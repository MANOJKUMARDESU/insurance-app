import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-audit-records',
  imports: [CommonModule, FormsModule],
  templateUrl: './audit-records.component.html',
  styleUrl: './audit-records.component.css'
})
export class AuditRecordsComponent {
  auditLogs: any[] = [];
  summary: any = null;
  errorMessage: string = '';

  constructor(private adminService: AdminService, private router:Router) {}

  ngOnInit(): void {
    this.loadAuditLogs();
    this.loadSummary();
  }

  loadAuditLogs() {
    this.adminService.getAuditLogs().subscribe({
      next: (res) => {
        this.auditLogs = res.audit || [];
      },
      error: (err) => {
        this.errorMessage = 'Could not fetch audit logs.';
      }
    });
  }

  loadSummary() {
    this.adminService.getSummary().subscribe({
      next: (res) => {
        this.summary = res;
      },
      error: (err) => {
        this.errorMessage = 'Could not fetch summary data.';
      }
    });
  }

  goBack() {
    this.router.navigate(['/admin']);
  }
}
 