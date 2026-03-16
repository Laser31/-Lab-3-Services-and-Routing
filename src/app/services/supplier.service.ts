import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  getSupplier(supplierId: number): Supplier | undefined {
    throw new Error('Method not implemented.');
  }
  private suppliers: Supplier[] = [
    {
      id: 1,
      supplierName: 'TechDistributors Inc.',
      location: 'San Francisco, CA',
      email: 'contact@techdistributors.com',
      contactPerson: 'John Smith',
      phone: '+1 (555) 123-4567',
      productsSupplied: 'Laptops, Monitors, Printers'
    },
    {
      id: 2,
      supplierName: 'Global Furniture Suppliers',
      location: 'Chicago, IL',
      email: 'sales@globalfurniture.com',
      contactPerson: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      productsSupplied: 'Office Chairs, Desks, Filing Cabinets, Ergonomic Furniture'
    },
    {
      id: 3,
      supplierName: 'Fresh Food Distributors',
      location: 'Miami, FL',
      email: 'orders@freshfood.com',
      contactPerson: 'Maria Garcia',
      phone: '+1 (555) 345-6789',
      productsSupplied: 'Fresh Produce, Dairy Products, Meats, Seafood'
    },
    {
      id: 4,
      supplierName: 'Auto Parts Direct',
      location: 'Detroit, MI',
      email: 'parts@autodirect.com',
      contactPerson: 'Robert Brown',
      phone: '+1 (555) 456-7890',
      productsSupplied: 'Engine Parts, Brakes, Tires, Batteries, Oil Filters'
    },
    {
      id: 5,
      supplierName: 'Office Supplies Co.',
      location: 'New York, NY',
      email: 'customerservice@officesupplies.com',
      contactPerson: 'Emily Davis',
      phone: '+1 (555) 567-8901',
      productsSupplied: 'Paper, Pens, Folders, Printer Ink, Desk Accessories'
    },
    {
      id: 6,
      supplierName: 'Medical Equipment Solutions',
      location: 'Boston, MA',
      email: 'info@medequip.com',
      contactPerson: 'Dr. Michael Wilson',
      phone: '+1 (555) 678-9012',
      productsSupplied: 'Stethoscopes, Blood Pressure Monitors, Medical Beds, Surgical Tools'
    },
    {
      id: 7,
      supplierName: 'Industrial Tools & Hardware',
      location: 'Houston, TX',
      email: 'sales@industrialtools.com',
      contactPerson: 'James Anderson',
      phone: '+1 (555) 789-0123',
      productsSupplied: 'Power Tools, Hand Tools, Safety Equipment, Hardware Supplies'
    },
    {
      id: 8,
      supplierName: 'Eco-Friendly Packaging',
      location: 'Portland, OR',
      email: 'green@ecopackaging.com',
      contactPerson: 'Lisa Thompson',
      phone: '+1 (555) 890-1234',
      productsSupplied: 'Biodegradable Boxes, Recycled Paper, Compostable Bags, Eco Tape'
    },
    {
      id: 9,
      supplierName: 'IT Solutions & Services',
      location: 'Austin, TX',
      email: 'support@itsolutions.com',
      contactPerson: 'David Martinez',
      phone: '+1 (555) 901-2345',
      productsSupplied: 'Software Licenses, Cloud Services, IT Consulting, Network Equipment'
    },
    {
      id: 10,
      supplierName: 'Construction Materials Ltd.',
      location: 'Denver, CO',
      email: 'materials@constructionltd.com',
      contactPerson: 'Jennifer White',
      phone: '+1 (555) 012-3456',
      productsSupplied: 'Cement, Steel, Lumber, Bricks, Insulation Materials'
    }
  ];


  getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(s => s.id === id);
  }

  updateSupplier(updatedSupplier: Supplier): boolean {
    const index = this.suppliers.findIndex(s => s.id === updatedSupplier.id);
    if (index !== -1) {
      this.suppliers[index] = { ...updatedSupplier };
      return true;
    }
    return false;
  }
}