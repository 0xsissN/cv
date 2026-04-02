import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { Project } from '../../../../shared/types/project.type';

@Component({
  selector: 'app-project',
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent {
  currentProject = 0;
  totalProjects = 3;

  projects: Record<number, Project> = {
    0: {
      id: 1,
      title: 'Counseling And Guidance Medical History',
      description:
        'The primary goal of this project, developed at Universidad Privada Domingo Savio (UPDS), is to combine technology and mental health services to create a practical, secure, and user-friendly solution tailored to the needs of psychologists within an academic and professional context.',
      image: 'assets/images/mental-health.webp',
      category: 'Web App',
      categoryColor: 'bg-purple-600',
      technologies: 'Angular, .NET, SQL Server',
      demoLink: 'https://tarija.upds.edu.bo/historia-clinica/',
    },
    1: {
      id: 2,
      title: 'Business Roundtable',
      description:
        'This project was designed and developed at Universidad Privada Domingo Savio (UPDS) as an academic initiative aimed at integrating technology and business innovation. It provides businesses with the possibility to select participation plans according to their needs and schedule meetings with other companies in a structured and efficient way, offering a scalable and user-friendly digital solution that strengthens inter-business communication and encourages sustainable professional growth.',
      image: 'assets/images/business.webp',
      category: 'Dashboard',
      categoryColor: 'bg-blue-600',
      technologies: 'Angular, Firebase',
      demoLink: 'https://tarija.upds.edu.bo/rueda-empresarial/',
    },
    2: {
      id: 3,
      title: 'Environmental Education',
      description:
        'This project is designed to showcase and preserve knowledge about the biodiversity of Tarija',
      image: 'assets/images/biodiversity.webp',
      category: 'Web App',
      categoryColor: 'bg-orange-500',
      technologies: 'Angular',
      demoLink: 'https://environmental-education-angular.vercel.app/home',
    },
  };

  get currentProjectData(): Project {
    return this.projects[this.currentProject];
  }

  nextProject(): void {
    this.currentProject = (this.currentProject + 1) % this.totalProjects;
  }

  prevProject(): void {
    this.currentProject =
      (this.currentProject - 1 + this.totalProjects) % this.totalProjects;
  }

  goToProject(index: number): void {
    this.currentProject = index;
  }

  getTechArray(): string[] {
    return this.currentProjectData.technologies.split(', ');
  }

  getProjectNumber(): string {
    return String(this.currentProjectData.id).padStart(2, '0');
  }

  getIndicatorRange(): number[] {
    const range: number[] = [];
    for (let i = 0; i < this.totalProjects; i++) {
      range.push(i);
    }
    return range;
  }
}
