import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationComponent } from '@shared/components/notification/notification.component';

@Component({
  selector: 'app-add-lots-estimation',
  imports: [NotificationComponent, FormsModule, CommonModule],
  templateUrl: './add-lots-estimation.component.html',
  styleUrl: './add-lots-estimation.component.css'
})
export class AddLotsEstimationComponent {

  notification = { show: false, message: '', type: 'success' as 'success' | 'error' | 'info' };
  notificationMessage: string = '';
  notificationType: 'success' | 'error' | 'info' = 'success';
  notificationShow: boolean = false;

  constructor(private router: Router) {}
  onNotificationClosed() {
    this.notification.show = false;
  }

  backToPage(page: string){
    this.router.navigate([page]);
  }
}
