import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Service, Method, Argument } from '../../models/service.model';

@Component({
  selector: 'app-method-details',
  imports: [],
  templateUrl: './method-details.html',
  styleUrl: './method-details.css',
})
export class MethodDetailsComponent implements OnInit {
  service: Service | null = null;
  isLoading = true;
  errorMessage = '';
  serviceId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.serviceId = +id;
        this.loadServiceData();
      } else {
        this.errorMessage = 'ID сервиса не указан';
        this.isLoading = false;
      }
    });
  }

  loadServiceData(): void {
    this.isLoading = true;
    this.apiService.getAllServices().subscribe({
      next: (services) => {
        const foundService = services.find(s => s.ID === this.serviceId);
        
        if (foundService) {
          this.service = foundService;
        } else {
          this.errorMessage = 'Сервис не найден';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Ошибка при загрузке данных';
        this.isLoading = false;
        console.error('Error loading service details:', error);
      }
    });
  }

  getArgumentRequirement(isRequired: boolean): string {
    return isRequired ? 'Да' : 'Нет';
  }

  getPrivacyStatus(isPrivate: boolean): string {
    return isPrivate ? 'Приватный' : 'Публичный';
  }
}
