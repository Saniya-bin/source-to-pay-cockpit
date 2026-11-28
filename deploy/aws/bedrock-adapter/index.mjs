// AWS Lambda behind API Gateway: the cockpit's AI adapter on Amazon Bedrock.
// The browser posts { prompt, tier } and gets back { result, usage } or { error }.
// It stands in for claude.ai's sample.json(prompt, { modelTier }) in the artifact.
// AWS credentials come from the Lambda's execution role; no keys in the browser.
import { AnthropicBedrockMantle } from "@anthropic-ai/bedrock-sdk";

const REGION = process.env.AWS_REGION || "us-east-1";
// Copy exact IDs from the Bedrock model catalog. QUICK_MODEL_ID is optional.
const MODEL_ID = process.env.MODEL_ID || "anthropic.claude-opus-5-5";
const QUICK_MODEL_ID = process.env.QUICK_MODEL_ID || MODEL_ID;
const MAX_PROMPT_CHARS = 40_000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";

const client = new AnthropicBedrockMantle({ awsRegion: REGION });

const SYSTEM = [
  "You are the AI behind the Source-to-Pay Cockpit, a procurement tool for buyers.",
  "Reply with one JSON value only, no prose and no code fences.",
  "If the request cannot be answered from what you were given, reply {\"error\": \"<short reason>\"}.",
].join(" ");

const reply = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    ...(ALLOWED_ORIGIN && { "Access-Control-Allow-Origin": ALLOWED_ORIGIN }),
  },
  body: JSON.stringify(body),
});

export const handler = async (event) => {
  let input;
  try {
    input = JSON.parse(event.body || "{}");
  } catch {
    return reply(400, { error: "Body must be JSON" });
  }
  const prompt = typeof input.prompt === "string" ? input.prompt.trim() : "";
  if (!prompt) return reply(400, { error: "prompt is required" });
  if (prompt.length > MAX_PROMPT_CHARS) return reply(413, { error: "prompt is too long" });

  // Who asked, from the Cognito authorizer, for the audit log.
  const user = event.requestContext?.authorizer?.jwt?.claims?.email || "unknown";
  const model = input.tier === "quick" ? QUICK_MODEL_ID : MODEL_ID;

  let message;
  try {
    message = await client.messages.create({
      model,
      max_tokens: 4096,
      system: SYSTEM,
      messages: [{ role: "user", content: prompt }],
    });
  } catch (err) {
    console.error(JSON.stringify({ user, model, error: err?.message, status: err?.status }));
    const status = err?.status === 429 ? 429 : 502;
    return reply(status, { error: status === 429 ? "AI is busy, try again shortly" : "AI call failed" });
  }

  console.log(JSON.stringify({ user, model, stop: message.stop_reason, usage: message.usage }));

  if (message.stop_reason === "refusal") {
    return reply(422, { error: "The AI declined this request", usage: message.usage });
  }
  const text = message.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  let result;
  try {
    result = JSON.parse(text);
  } catch {
    // The cockpit falls back to its rules when result is not JSON.
    return reply(200, { result: null, raw: text, usage: message.usage });
  }
  return reply(200, { result, usage: message.usage });
};
