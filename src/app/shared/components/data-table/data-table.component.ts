import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

export interface TableColumn {
  header: string;
  field: string;
  sortable?: boolean;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
  animations: [
    trigger('fadeInRow', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(5px)' }),
        animate('150ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeInMenu', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('100ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() actionsField = 'actions';
  @Input() headerColor: string = 'bg-indigo-600';
  @Input() rowHoverColor: string = 'hover:bg-blue-50/20';

  @Output() actionClicked = new EventEmitter<{action: string, item: any}>();
  @Output() globalActionClicked = new EventEmitter<{action: string, items: any[]}>();

  activeMenu: number | null = null;
  selectedItems: any[] = [];
  isAllSelectedChecked: boolean = false;

  selectRow(index: number) {
    this.toggleRowSelection(this.data[index]);
  }

  toggleRowSelection(item: any) {
    item.selected = !item.selected;
    this.updateSelectedItems();
    this.activeMenu = null; // Close any open action menu
    // If any row is deselected individually, uncheck "select all"
    if (!item.selected) {
      this.isAllSelectedChecked = false;
    }
  }

  selectAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.isAllSelectedChecked = checked;
    this.data.forEach(item => item.selected = checked);
    this.updateSelectedItems();
    this.activeMenu = null; // Close any open action menu
  }

  isAllSelected(): boolean {
    return this.data.length > 0 && this.data.every(item => item.selected);
  }

  updateSelectedItems() {
    this.selectedItems = this.data.filter(item => item.selected);
    // Update isAllSelectedChecked based on whether all items are selected
    if (!this.isAllSelectedChecked) {
      this.isAllSelectedChecked = this.data.length > 0 && this.data.every(item => item.selected);
    }
  }

  toggleActionMenu(id: number) {
    this.activeMenu = this.activeMenu === id ? null : id;
  }

  onActionClick(action: string, item: any) {
    this.activeMenu = null;
    this.actionClicked.emit({action, item});
  }

  onGlobalActionClick(action: string) {
    this.globalActionClicked.emit({action, items: this.selectedItems});
    this.activeMenu = null;
  }
}