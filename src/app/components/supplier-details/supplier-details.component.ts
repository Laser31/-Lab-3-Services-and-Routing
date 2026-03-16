import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { Supplier } from '../../models/supplier.interface';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-supplier-details',
  standalone: true, // Make sure this is true
  imports: [
    CommonModule,
    RouterModule,
    FormsModule  // Add FormsModule here
  ],
  templateUrl: './supplier-details.component.html',
  styleUrls: ['./supplier-details.component.css']
})
export class SupplierDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private supplierService = inject(SupplierService);
  
  supplier: Supplier | undefined;
  supplierId: number = 0;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.supplierId = +params['id'];
      this.loadSupplier();
    });
  }

  loadSupplier(): void {
    this.supplier = this.supplierService.getSupplierById(this.supplierId);
  }

  saveChanges(): void {
    if (this.supplier) {
      this.supplierService.updateSupplier(this.supplier);
      this.goBack();
    }
  }

  goBack(): void {
    this.router.navigate(['/suppliers']);
  }
}