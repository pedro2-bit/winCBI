import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { LoadingComponent } from '@shared/components/loading/loading.component';
import { Store, select } from '@ngrx/store';
import { Router } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { NotificationService } from '../../../../core/services/notification.service';
  import { NotificationComponent } from '@shared/components/notification/notification.component';
import { selectUser } from '../../../../store/user.selectors';

Chart.register(...registerables);

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss'],
  standalone: true,
  imports: [CommonModule, LoadingComponent, NotificationComponent, TranslateModule]
})
export class StatisticsComponent implements OnInit, AfterViewInit {
  @ViewChild('ordersChart') ordersChart!: ElementRef;
  @ViewChild('statusChart') statusChart!: ElementRef;

  loading = false;
  orders: any[] = [];
  lastOrders: any[] = [];
  totalOrders = 0;
  ordersByStatus: { [key: string]: number } = {};

  showFirstLoginMessage = false;
  user: any;
   // Notification state
  notification = {
    show: false,
    message: '',
    type: 'info' as 'success' | 'error' | 'info'
  };

  showNotification(message: string, type: 'success' | 'error' | 'info' = 'info') {
    this.notification = { show: true, message, type };
  }

  onNotificationClosed() {
    this.notification.show = false;
  }

  constructor(
    private store: Store,
    private router: Router,
    private userService: UserService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.store.pipe(select(selectUser)).subscribe((user: any) => {
      this.user = user;
      
    });
    //this.loadOrders();
  }

  goToProfileAndOpenPasswordModal() {
    this.showFirstLoginMessage = false;
    this.router.navigate(['/app/settings/profile'], { state: { openPasswordModal: true } });
  }

  submitted = false;

  keepCurrentPassword() {
    if (this.submitted) return;
    this.submitted = true;
    this.userService.keepCurrentPassword().subscribe({
      next: () => {
        this.showFirstLoginMessage = false;
        // Utiliser l'action setUser pour recharger l'utilisateur
        this.userService.getUserData().subscribe(user => {          
          this.store.dispatch({ type: '[Auth] Set User', user });
        });
        this.showNotification('Votre mot de passe actuel a été conservé avec succès.', 'success');
      },
      error: () => {
        this.showNotification('Une erreur est survenue lors de la conservation du mot de passe.', 'error');
      },
      complete: () => {
        this.submitted = false;
      }
    });
  }

  private loadOrders() {
    this.loading = false;
    // this.ordersService.getOrders().subscribe({
    //   next: (response) => {
    //     this.orders = response.data;
    //     this.totalOrders = this.orders.length;
    //     this.lastOrders = this.orders
    //       .sort((a, b) => new Date(b.dateCreate).getTime() - new Date(a.dateCreate).getTime())
    //       .slice(0, 10);
    //     this.calculateStatistics();
    //     this.loading = false;
    //     setTimeout(() => {
    //       this.initCharts();
    //     });
    //   },
    //   error: (error) => {
    //     console.error('Erreur lors du chargement des commandes:', error);
    //     this.loading = false;
    //   }
    // });
  }

  private calculateStatistics() {
    // Calculer les commandes par statut
    this.ordersByStatus = this.orders.reduce((acc, order) => {
      const status = order.statutCourant.libelle;
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});
  }

  getStatusClass(status: string): string {
    const statusClasses: { [key: string]: string } = {
      'ARRIVEE_COMMAND': 'bg-yellow-100 text-yellow-800',
      'SELECTION_PRODUIT': 'bg-blue-100 text-blue-800',
      'TRAITEMENT_PRODCTION': 'bg-purple-100 text-purple-800',
      'STOCKAGE': 'bg-orange-100 text-orange-800',
      'EVACCUATION': 'bg-green-100 text-green-800'
    };
    return statusClasses[status] || 'bg-gray-100 text-gray-800';
  }

  ngAfterViewInit() {
    if (this.orders.length > 0) {
      this.initCharts();
    }
  }

  private initCharts() {
    if (this.ordersChart && this.statusChart) {
      this.initOrdersChart();
      this.initStatusChart();
    }
  }

  private initOrdersChart() {
    const ctx = this.ordersChart.nativeElement.getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
        datasets: [{
          label: 'Commandes',
          data: [65, 78, 90, 4, 156],
          borderColor: '#10B981',
          tension: 0.4,
          fill: true,
          backgroundColor: 'rgba(16, 185, 129, 0.1)'
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  private initStatusChart() {
    const ctx = this.statusChart.nativeElement.getContext('2d');
    const statusLabels = Object.keys(this.ordersByStatus);
    const statusData = Object.values(this.ordersByStatus);

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: statusLabels,
        datasets: [{
          data: statusData,
          backgroundColor: [
            '#FCD34D', // jaune
            '#60A5FA', // bleu
            '#A78BFA', // violet
            '#FDBA74', // orange
            '#34D399', // vert
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'right'
          }
        }
      }
    });
  }
}