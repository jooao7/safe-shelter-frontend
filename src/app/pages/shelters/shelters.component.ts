import { Component, OnInit } from '@angular/core';
import { ShelterService } from '../../services/shelter.service';
import { Shelter } from '../../models/shelter.model';

import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-shelters',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    FormsModule,
    InputTextModule,
    ButtonModule
  ],
  templateUrl: './shelters.component.html',
  styleUrls: ['./shelters.component.scss']
})
export class SheltersComponent implements OnInit {

  shelters: Shelter[] = [];

  searchTerm: string = '';
  currentTime: string = '';

  newShelter: Shelter = {
    name: '',
    address: '',
    city: '',
    capacity: 0,
    current_occupancy: 0,
    status: 'disponivel'
  };

  constructor(private shelterService: ShelterService) {}

  ngOnInit(): void {
    this.loadShelters();
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
  }

  // 🔥 CARREGAR E CALCULAR STATUS
  loadShelters() {
    this.shelterService.getShelters()
      .subscribe({
        next: (data) => {
          this.shelters = data.map(s => {
            const percent = s.current_occupancy / s.capacity;

            let status = 'disponivel';
            if (percent >= 1) status = 'lotado';
            else if (percent >= 0.7) status = 'critico';

            return { ...s, status };
          });
        },
        error: (err) => console.error('Erro ao buscar:', err)
      });
  }

  // 🔥 CADASTRAR
  addShelter() {
    if (!this.newShelter.name || !this.newShelter.city) {
      alert('Preencha nome e cidade');
      return;
    }

    this.shelterService.createShelter(this.newShelter)
      .subscribe({
        next: () => {
          console.log('Abrigo cadastrado com sucesso');

          this.loadShelters(); // 🔥 atualiza tabela

          this.newShelter = {
            name: '',
            address: '',
            city: '',
            capacity: 0,
            current_occupancy: 0,
            status: 'disponivel'
          };
        },
        error: (err) => {
          console.error('Erro ao cadastrar:', err);
          alert('Erro ao cadastrar abrigo');
        }
      });
  }

  // 🕒 CLOCK
  updateClock() {
    this.currentTime = new Date().toLocaleTimeString();
  }

  // 📊 KPIs
  countByStatus(status: string): number {
    return this.shelters.filter(s => s.status === status).length;
  }

  getPercent(status: string): number {
    if (!this.shelters.length) return 0;
    return (this.countByStatus(status) / this.shelters.length) * 100;
  }

  get totalOccupancy(): number {
    return this.shelters.reduce((acc, s) => acc + s.current_occupancy, 0);
  }

  get globalOccupancyPercent(): number {
    const totalCapacity = this.shelters.reduce((acc, s) => acc + s.capacity, 0);
    if (!totalCapacity) return 0;
    return (this.totalOccupancy / totalCapacity) * 100;
  }

  // 🔍 FILTRO
  get filteredShelters(): Shelter[] {
    if (!this.searchTerm) return this.shelters;

    return this.shelters.filter(s =>
      s.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.city.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // 📈 BARRA
  getOccupancyPercent(shelter: Shelter): number {
    if (!shelter.capacity) return 0;
    return (shelter.current_occupancy / shelter.capacity) * 100;
  }

  // 🏷 LABEL STATUS
  getStatusLabel(status: string): string {
    switch (status) {
      case 'disponivel': return 'Disponível';
      case 'critico': return 'Crítico';
      case 'lotado': return 'Lotado';
      default: return status;
    }
  }
}