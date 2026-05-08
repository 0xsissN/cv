import { Component, computed, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { Project } from '../../../../shared/types/project.type';
@Component({
  selector: 'app-project',
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent {
  currentProject = signal<number>(0);

  projects: Record<number, Project> = {
    0: {
      id: 1,
      title: 'Technical Support UPDS',
      description:
        'Technical Support UPDS is a centralized platform designed to manage IT assets and support operations within the institution. The system currently focuses on inventory management and is planned to expand with features like equipment lending, maintenance records, and incident tracking.',
      image: 'assets/images/support.webp',
      technologies: 'Angular, .NET, SQL Server',
      demoLink: 'https://tarija.upds.edu.bo/soporte/',
    },
    1: {
      id: 2,
      title: 'Counseling And Guidance Medical History',
      description:
        'The primary goal of this project, developed at Universidad Privada Domingo Savio (UPDS), is to combine technology and mental health services to create a practical, secure, and user-friendly solution tailored to the needs of psychologists within an academic and professional context.',
      image: 'assets/images/mental-health.webp',
      technologies: 'Angular, .NET, SQL Server',
      demoLink: 'https://tarija.upds.edu.bo/historia-clinica/',
    },
    2: {
      id: 3,
      title: 'Business Roundtable',
      description:
        'This project was designed and developed at Universidad Privada Domingo Savio (UPDS) as an academic initiative aimed at integrating technology and business innovation. It provides businesses with the possibility to select participation plans according to their needs and schedule meetings with other companies in a structured and efficient way, offering a scalable and user-friendly digital solution that strengthens inter-business communication and encourages sustainable professional growth.',
      image: 'assets/images/business.webp',
      technologies: 'Angular, Firebase',
      demoLink: 'https://tarija.upds.edu.bo/rueda-empresarial/',
    },
  };

  totalProjects = signal<number>(Object.keys(this.projects).length);

  currentProjectData = computed(() => this.projects[this.currentProject()]);

  techArray = computed(() =>
    this.currentProjectData().technologies.split(', '),
  );

  projectNumber = computed(() =>
    String(this.currentProjectData().id).padStart(2, '0'),
  );

  indicatorRange = computed(() =>
    Array.from({ length: this.totalProjects() }, (_, i) => i),
  );

  nextProject() {
    this.currentProject.set((this.currentProject() + 1) % this.totalProjects());
  }

  prevProject() {
    this.currentProject.set(
      (this.currentProject() - 1 + this.totalProjects()) % this.totalProjects(),
    );
  }

  goToProject(index: number) {
    this.currentProject.set(index);
  }

  getIndicatorRange(): number[] {
    const range: number[] = [];
    for (let i = 0; i < this.totalProjects(); i++) {
      range.push(i);
    }
    return range;
  }
}
