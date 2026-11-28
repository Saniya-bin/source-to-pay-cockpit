import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ArchNode, HEADLINE, SUBHEAD, nodeById } from './data/architecture';
import { Icon } from './components/icon';
import { ArchitectureView, Highlight } from './components/architecture-view';
import { CatalogueView } from './components/catalogue-view';
import { NodeDetail } from './components/node-detail';

type Tab = 'landscape' | 'catalogue';

@Component({
  selector: 'app-root',
  imports: [Icon, ArchitectureView, CatalogueView, NodeDetail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly headline = HEADLINE;
  protected readonly subhead = SUBHEAD;

  protected readonly activeTab = signal<Tab>('landscape');
  protected readonly selectedId = signal<string | null>(null);
  protected readonly highlight = signal<Highlight | null>(null);

  protected readonly selectedNode = computed(() => {
    const id = this.selectedId();
    return id ? nodeById(id) : undefined;
  });

  protected spotlight(n: ArchNode) {
    this.highlight.set({ label: n.name, ids: [n.id] });
    this.activeTab.set('landscape');
    window.scrollTo({ top: 0 });
  }
}
