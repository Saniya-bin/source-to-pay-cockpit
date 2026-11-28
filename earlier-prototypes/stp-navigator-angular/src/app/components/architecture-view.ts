import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ArchNode, NODES, STAGES, TIERS, Tier } from '../data/architecture';
import { Icon } from './icon';

export interface Highlight {
  label: string;
  ids: string[];
}

@Component({
  selector: 'app-architecture-view',
  imports: [Icon, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './architecture-view.html',
  styleUrl: './architecture-view.css',
})
export class ArchitectureView {
  /** Elements to spotlight (e.g. the platforms behind one use case). */
  readonly highlight = input<Highlight | null>(null);
  readonly openNode = output<string>();
  readonly clearHighlight = output<void>();

  protected readonly tiers = Object.entries(TIERS).map(([id, t]) => ({ id: id as Tier, ...t }));
  protected readonly activeTiers = signal<Set<Tier>>(new Set(['dbb', 'strengthen', 'strategic']));
  protected readonly newOnly = signal(false);
  protected readonly aiOnly = signal(false);

  protected readonly stats = {
    platforms: NODES.filter(n => n.kind === 'platform').length,
    agents: NODES.filter(n => n.kind === 'agent').length,
    isNew: NODES.filter(n => n.isNew).length,
  };

  protected readonly stages = STAGES.map(stage => {
    const platforms = NODES.filter(n => n.stage === stage.id && n.kind === 'platform');
    const agents = NODES.filter(n => n.stage === stage.id && n.kind === 'agent');
    const groups = [...new Set(agents.map(a => a.group))].map(g => agents.filter(a => a.group === g));
    return {
      ...stage,
      columnsOfNodes: Array.from({ length: stage.columns }, (_, c) => platforms.filter(p => (p.col ?? 0) === c)),
      agentGroups: groups,
    };
  });

  protected readonly enabler = NODES.find(n => n.kind === 'enabler')!;

  protected readonly filtersActive = computed(() => this.activeTiers().size < 3 || this.newOnly() || this.aiOnly());

  /** Map of node id → 'on' | 'dim' | 'spot' for the current filters / highlight. */
  protected readonly state = computed(() => {
    const tiers = this.activeTiers(), newOnly = this.newOnly(), aiOnly = this.aiOnly();
    const spot = this.highlight() ? new Set(this.highlight()!.ids) : null;
    const out: Record<string, 'on' | 'dim' | 'spot'> = {};
    for (const n of NODES) {
      if (spot) out[n.id] = spot.has(n.id) ? 'spot' : 'dim';
      else out[n.id] = tiers.has(n.tier) && (!newOnly || n.isNew) && (!aiOnly || n.aiAgent) ? 'on' : 'dim';
    }
    return out;
  });

  protected readonly matchCount = computed(() => Object.values(this.state()).filter(s => s !== 'dim').length);

  protected toggleTier(t: Tier) {
    this.activeTiers.update(set => {
      const next = new Set(set);
      if (next.has(t)) next.delete(t); else next.add(t);
      return next.size ? next : new Set(['dbb', 'strengthen', 'strategic'] as Tier[]);
    });
  }

  protected resetFilters() {
    this.activeTiers.set(new Set(['dbb', 'strengthen', 'strategic']));
    this.newOnly.set(false);
    this.aiOnly.set(false);
  }

  protected label(n: ArchNode) {
    const bits = [n.name, n.description.replace(/\.+$/, ''), TIERS[n.tier].label];
    if (n.isNew) bits.push('New');
    if (n.aiAgent) bits.push('AI agents');
    if (n.targetYear) bits.push(`target ${n.targetYear}`);
    if (n.financeManaged) bits.push('managed by Finance');
    return bits.join(', ');
  }
}
