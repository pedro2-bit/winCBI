import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataTableComponent } from '@shared/components/data-table/data-table.component';
import { NotificationComponent } from '@shared/components/notification/notification.component';
import { PaginatorComponent } from '@shared/components/paginator/paginator.component';

@Component({
  selector: 'app-lots-estimation',
  imports: [NotificationComponent, FormsModule, CommonModule, PaginatorComponent, ReactiveFormsModule, DataTableComponent],
  templateUrl: './lots-estimation.component.html',
  styleUrl: './lots-estimation.component.css'
})
export class LotsEstimationComponent {

  activeMenu: number | null = null;
  showModal = false;
  modalTitle = '';
  modalContent = '';
  modalType: 'details' | 'edit' | 'delete' = 'details';
  notification = { show: false, message: '', type: 'success' as 'success' | 'error' | 'info' };
  notificationMessage: string = '';
  notificationType: 'success' | 'error' | 'info' = 'success';
  notificationShow: boolean = false;

  totalItems = 0;
  totalPages = 1;
  currentPage = 1;
  pageSize = 10;
  pageSizeOptions = [ 10, 15, 25, 50];

  showAddModal = false;
  forets = ['Forêt Nord', 'Forêt Sud', 'Forêt Est', 'Forêt Ouest'];
  addForm: FormGroup;

  tableColumns = [
  { header: 'Parcelle', field: 'parcelle' },
  { header: 'Forêt', field: 'foret' },
  { header: 'Article', field: 'article' },
  { header: 'Mesure', field: 'mesure' },
  { header: 'Actions', field: 'actions' }
];

lotsData = [
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
    { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
    { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
    { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
    { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  { id: 1, parcelle: 'P001', foret: 'Forêt Nord', article: 'ARB-001', mesure: '120m³' },
  // ... autres données
];

handleTableAction(event: {action: string, item: any}) {
  switch(event.action) {
    case 'details':
      this.openDetailsModal(event.item);
      break;
    case 'edit':
      this.openEditModal(event.item);
      break;
    case 'delete':
      this.openDeleteModal(event.item);
      break;
  }
}

handleAction(event: { action: string, item: any }) {
    console.log(`Action: ${event.action}, Item:`, event.item);
  }

  handleGlobalAction(event: { action: string, items: any[] }) {
    if (event.action === 'print') {
      console.log('Printing items:', event.items);
      // Implement print logic, e.g., window.print()
    } else if (event.action === 'delete') {
      console.log('Deleting items:', event.items);
      // Implement delete logic, e.g., remove items from data
      this.lotsData = this.lotsData.filter(item => !event.items.includes(item));
    }
  }

  constructor(private fb: FormBuilder, private router: Router) {
    this.addForm = this.fb.group({
      parcelle: ['', Validators.required],
      foret: ['', Validators.required],
      article: ['', Validators.required],
      mesure: ['', [Validators.required, Validators.min(0)]]
    });
  }



  toggleActionMenu(rowId: number) {
    this.activeMenu = this.activeMenu === rowId ? null : rowId;
  }

  openDetailsModal(item: any) {
  this.modalTitle = 'Détails du lot';
  this.modalContent = `Informations détaillées sur le lot ${item.parcelle}...`;
  this.modalType = 'details';
  this.showModal = true;
  this.activeMenu = null;
}

openEditModal(item: any) {
  this.modalTitle = 'Modifier le lot';
  this.modalContent = `Formulaire de modification du lot ${item.parcelle}...`;
  this.modalType = 'edit';
  this.showModal = true;
  this.activeMenu = null;
  // Pré-remplir le formulaire si nécessaire
}

openDeleteModal(item: any) {
  this.modalTitle = 'Supprimer le lot';
  this.modalContent = `Êtes-vous sûr de vouloir supprimer le lot ${item.parcelle}? Cette action est irréversible.`;
  this.modalType = 'delete';
  this.showModal = true;
  this.activeMenu = null;
}

  closeModal() {
    this.showModal = false;
  }

  confirmDelete() {
    // Logique de suppression ici
    this.showModal = false;
    // Afficher une notification si nécessaire
  }

    

  onNotificationClosed() {
    this.notification.show = false;
  }

  changePage(page: number): void {
    this.currentPage = page;
    // this.loadForets();
  }

  changePageSize(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    // this.loadForets();
  }


  openAddModal() {
    this.showAddModal = true;
  }

  redirectToPage(page: string) {
    this.router.navigate([page]);
  }

  closeAddModal() {
    this.showAddModal = false;
    this.addForm.reset();
  }

  submitAddForm() {
    if (this.addForm.invalid) {
      // Marque tous les champs comme touchés pour afficher les erreurs
      this.addForm.markAllAsTouched();
      return;
    }

    const formData = this.addForm.value;
    console.log('Données du formulaire:', formData);
    
    // Ici vous pouvez ajouter la logique pour enregistrer les données
    // Par exemple : this.lotService.addLot(formData).subscribe(...);
    
    this.closeAddModal();
  }
}
