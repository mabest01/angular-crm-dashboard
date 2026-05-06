import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Project = {
  code: string;
  client: string;
  owner: string;
  status: 'Active' | 'Blocked' | 'Delivered';
  budget: number;
  margin: number;
};

@Component({
  selector: 'app-crm-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  projects: Project[] = [
    { code: 'CRM-001', client: 'M&O', owner: 'El Mahdi', status: 'Active', budget: 22000, margin: 9200 },
    { code: 'SUP-014', client: 'LANERA', owner: 'Support', status: 'Blocked', budget: 7600, margin: 2400 },
    { code: 'WEB-021', client: 'DPRH', owner: 'El Mahdi', status: 'Delivered', budget: 14800, margin: 6100 }
  ];

  get totalBudget(): number {
    return this.projects.reduce((sum, project) => sum + project.budget, 0);
  }

  get averageMargin(): number {
    return Math.round(this.projects.reduce((sum, project) => sum + project.margin, 0) / this.projects.length);
  }
}
