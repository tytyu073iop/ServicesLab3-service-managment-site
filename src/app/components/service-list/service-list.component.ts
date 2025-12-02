import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Service } from '../../models/service.model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-service-list',
  imports: [FormsModule],
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.css',
})
export class ServiceListComponent implements OnInit {
  services: Service[] = [];
  filteredServices: Service[] = [];
  isLoading = true;
  errorMessage = '';
  searchTerm = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.isLoading = true;
    this.apiService.getAllServices().subscribe({
      next: (data) => {
        this.services = data;
        this.filteredServices = data.filter(service => 
          service.serviceName && service.serviceName.trim() !== '' && service.serviceName !== 'string'
        );
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Ошибка при загрузке данных. Пожалуйста, попробуйте позже.';
        this.isLoading = false;
        console.error('Error loading services:', error);
      }
    });
  }

  goToServiceDetails(serviceId: number): void {
    this.router.navigate(['/service', serviceId]);
  }

  filterServices(): void {
    if (!this.searchTerm.trim()) {
      this.filteredServices = this.services.filter(service => 
        service.serviceName && service.serviceName.trim() !== '' && service.serviceName !== 'string'
      );
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredServices = this.services.filter(service => 
      service.serviceName && 
      service.serviceName.toLowerCase().includes(term) &&
      service.serviceName.trim() !== '' && 
      service.serviceName !== 'string'
    );
  }

  getServiceMethodCount(service: Service): number {
    return service.methods ? service.methods.length : 0;
  }
}
