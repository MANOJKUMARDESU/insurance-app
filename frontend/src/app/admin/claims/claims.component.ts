import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-claims',
  imports: [CommonModule , FormsModule],
  templateUrl: './claims.component.html',
  styleUrl: './claims.component.css',
})
export class ClaimsComponent {
  claims: any[] = [];
  selectedClaim: any = null;
  showClaimDetails: boolean = false;
  updateStatusMode: boolean = false;
  statusForm = {
    status: '',
    notes: '',
  };

  constructor(private adminService: AdminService , private router: Router) {}

  ngOnInit() {
    this.loadClaims();
  }

  loadClaims() {
    this.adminService.getAllClaims().subscribe({
      next: (res) => {
        this.claims = res.claims;
      },
      error: (err) => {
        console.error('Error fetching claims', err);
      },
    });
  }

  viewClaimDetails(claimId: string) {
    this.adminService.getClaimDetail(claimId).subscribe({
      next: (res) => {
        this.selectedClaim = res.claim;
        this.showClaimDetails = true;
        this.updateStatusMode = false;
      },
      error: (err) => {
        alert('Error loading claim details');
      },
    });
  }

  openUpdateStatusForm() {
    if (!this.selectedClaim) return;
    this.updateStatusMode = true;
    this.statusForm.status = this.selectedClaim.status;
    this.statusForm.notes = '';
  }

  updateClaimStatus() {
    if (!this.selectedClaim) return;
    this.adminService
      .updateClaimStatus(this.selectedClaim._id, {
        status: this.statusForm.status,
        notes: this.statusForm.notes,
      })
      .subscribe({
        next: (res) => {
          alert(res.message || 'Claim status updated');
          this.showClaimDetails = false;
          this.selectedClaim = null;
          this.loadClaims();
        },
        error: (err) => {
          alert('Error updating claim status');
        },
      });
  }

  closeModal() {
    this.showClaimDetails = false;
    this.selectedClaim = null;
    this.updateStatusMode = false;
  }
  goBack() {
    this.router.navigate(['/admin']);
  }
}
