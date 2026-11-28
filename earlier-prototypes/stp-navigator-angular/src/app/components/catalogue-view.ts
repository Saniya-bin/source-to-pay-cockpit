import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { ArchNode, NODES, NodeKind, STAGES, StageId, TIERS, stageTitle } from '../data/architecture';
import { Icon } from './icon';

@Component({
  selector: 'app-catalogue-view',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './catalogue-view.html',
  styleUrl: './catalogue-view.css',
})
export class CatalogueView {
  readonly openNode = output<string>();
  readonly showOnLandscape = output<ArchNode>();

  protected readonly stages = STAGES;
  protected readonly kinds: { id: NodeKind; label: string }[] = [
    { id: 'platform', label: 'Platforms' },
    { id: 'agent', label: 'AI agents' },
    { id: 'enabler', label: 'Enablers' },
  ];
  protected readonly tiers = TIERS;
  protected readonly stageTitle = stageTitle;
  protected readonly total = NODES.length;

  protected readonly search = signal('');
  protected readonly stage = signal<StageId | 'all-stages'>('all-stages');
  protected readonly kind = signal<NodeKind | 'any'>('any');

  protected readonly results = computed(() => {
    const q = this.search().trim().toLowerCase();
    const st = this.stage(), k = this.kind();
    return NODES.filter(n =>
      (st === 'all-stages' || n.stage === st || n.stage === 'all') &&
      (k === 'any' || n.kind === k) &&
      (!q || [n.name, n.description, ...(n.partners ?? [])].some(t => t.toLowerCase().includes(q))),
    );
  });

  protected onSearch(e: Event) {
    this.search.set((e.target as HTMLInputElement).value);
  }
}
