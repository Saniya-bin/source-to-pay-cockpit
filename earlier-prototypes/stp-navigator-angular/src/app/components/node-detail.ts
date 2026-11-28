import {
  ChangeDetectionStrategy, Component, ElementRef, afterRenderEffect, computed, input, output, viewChild,
} from '@angular/core';
import { ArchNode, NODES, STAGES, TIERS, stageTitle } from '../data/architecture';
import { Icon } from './icon';

@Component({
  selector: 'app-node-detail',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dlg aria-labelledby="node-title" (close)="closed.emit()" (click)="onBackdrop($event)">
      <div class="panel" [attr.data-tier]="node().tier">
        <header>
          <div>
            <div class="meta">
              <span class="pill tier">{{ tierLabel() }}</span>
              <span class="pill">{{ stage() }}</span>
              <span class="pill">{{ kindLabel() }}</span>
            </div>
            <h2 id="node-title">{{ node().name }}@if (node().targetYear) { <span class="year">target {{ node().targetYear }}</span> }</h2>
          </div>
          <button type="button" class="icon-btn" aria-label="Close" (click)="dlg.close()"><app-icon name="x" /></button>
        </header>

        <div class="body">
          <section>
            <p class="lead">{{ node().description }}</p>
            @if (node().kind === 'agent') {
              <p class="note">The slide gives only this agent's name. The description above is an interpretation.</p>
            }
            <div class="flags">
              @if (node().isNew) { <span class="flag"><app-icon name="lightbulb" [size]="14" class="m-new" /> New</span> }
              @if (node().aiAgent) { <span class="flag"><app-icon name="bot" [size]="14" class="m-ai" /> AI agents</span> }
              @if (node().financeManaged) { <span class="flag">Invoice &amp; payment managed by Finance</span> }
              @for (p of node().partners ?? []; track p) { <span class="flag">Partner: {{ p }}</span> }
            </div>
          </section>

          @if (outcomes().length) {
            <section>
              <h4><app-icon name="check" [size]="16" class="green" /> Stage outcomes it contributes to</h4>
              <ul class="outcomes">
                @for (o of outcomes(); track o) { <li>{{ o }}</li> }
              </ul>
            </section>
          }

          @if (siblings().length) {
            <section>
              <h4><app-icon name="layers" [size]="16" class="fuchsia" /> Also in {{ stage() }}</h4>
              <div class="related">
                @for (n of siblings(); track n.id) {
                  <button type="button" class="uc" [attr.data-tier]="n.tier" (click)="openNode.emit(n.id)">
                    <span class="swatch"></span>
                    <span><b>{{ n.name }}</b> <span class="sub">{{ n.description }}</span></span>
                    <app-icon name="chevron-right" [size]="16" />
                  </button>
                }
              </div>
            </section>
          }
        </div>

        <footer>
          <button type="button" class="primary" (click)="dlg.close()">Close</button>
        </footer>
      </div>
    </dialog>
  `,
  styleUrls: ['./dialog.css', './node-detail.css'],
})
export class NodeDetail {
  readonly node = input.required<ArchNode>();
  readonly closed = output<void>();
  readonly openNode = output<string>();
  private readonly dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  protected readonly tierLabel = computed(() => TIERS[this.node().tier].label);
  protected readonly stage = computed(() => stageTitle(this.node().stage));
  protected readonly kindLabel = computed(() =>
    ({ platform: 'Platform', agent: 'AI agent', enabler: 'Cross-cutting enabler' })[this.node().kind]);
  protected readonly outcomes = computed(() => {
    const s = this.node().stage;
    return s === 'all' ? [] : STAGES.find(x => x.id === s)!.outcomes;
  });
  protected readonly siblings = computed(() => {
    const n = this.node();
    return n.stage === 'all' ? [] : NODES.filter(x => x.stage === n.stage && x.id !== n.id);
  });

  constructor() {
    afterRenderEffect(() => {
      const el = this.dlg().nativeElement;
      if (!el.open) el.showModal();
    });
  }

  protected onBackdrop(e: MouseEvent) {
    if (e.target === this.dlg().nativeElement) this.dlg().nativeElement.close();
  }
}
