# Builds the Teams app package for the cockpit demo hosted on PMI's own web server.
# Usage: .\build-teams-app.ps1 -Url https://s2p-cockpit.example.internal/
# Output: cockpit-teams-app-<host>.zip in this folder, ready for the Teams admin center.
param([Parameter(Mandatory = $true)][string]$Url)
$ErrorActionPreference = 'Stop'
if (-not $Url.StartsWith('https://')) { throw 'The address must start with https://' }
$Url = $Url.TrimEnd('/') + '/'
$HostName = ([Uri]$Url).Host
if ($HostName -notmatch '^[A-Za-z0-9.-]+$') { throw "Unexpected host name: $HostName" }
$Dir = $PSScriptRoot
$Out = Join-Path $Dir "cockpit-teams-app-$HostName.zip"
$Tmp = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $Tmp | Out-Null
try {
  $Manifest = (Get-Content (Join-Path $Dir 'manifest.template.json') -Raw).Replace('{{BASE_URL}}', $Url).Replace('{{HOST}}', $HostName)
  # Write UTF-8 without a byte-order mark, which the Teams admin center expects.
  [IO.File]::WriteAllText((Join-Path $Tmp 'manifest.json'), $Manifest, (New-Object Text.UTF8Encoding $false))
  Copy-Item (Join-Path $Dir 'color.png'), (Join-Path $Dir 'outline.png') $Tmp
  if (Test-Path $Out) { Remove-Item $Out }
  Compress-Archive -Path (Join-Path $Tmp 'manifest.json'), (Join-Path $Tmp 'color.png'), (Join-Path $Tmp 'outline.png') -DestinationPath $Out
  Write-Output "Built $Out for $Url"
} finally {
  Remove-Item $Tmp -Recurse -Force
}
