import { Component, computed, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { TranslatePipe } from '@ngx-translate/core';

import { Project } from '../../../../shared/types/project.type';
@Component({
  selector: 'app-project',
  imports: [CommonModule, NgOptimizedImage, TranslatePipe],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent {
  currentProject = signal<number>(0);

  projects: Project[] = [
    {
      id: 1,
      title: 'project.support.title',
      description: 'project.support.description',
      image: 'assets/images/support.webp',
      technologies: ['Angular', '.NET', 'SQL Server'],
      demoLink: 'https://tarija.upds.edu.bo/soporte/',
    },
    {
      id: 2,
      title: 'project.medical.title',
      description: 'project.medical.description',
      image: 'assets/images/mental-health.webp',
      technologies: ['Angular', '.NET', 'SQL Server'],
      demoLink: 'https://tarija.upds.edu.bo/historia-clinica/',
    },
    // {
    //   id: 3,
    //   title: 'project.business.title',
    //   description: 'project.business.description',
    //   image: 'assets/images/business.webp',
    //   technologies: ['Angular', 'Supabase'],
    //   demoLink: 'https://tarija.upds.edu.bo/rueda-empresarial/',
    // },
    {
      id: 3,
      title: 'project.attendance.title',
      description: 'project.attendance.description',
      image: 'assets/images/attendance.webp',
      technologies: ['Angular', '.NET', 'SQL Server'],
      demoLink: 'https://tarija.upds.edu.bo/asistencia-med/',
    },
    // {
    //   id: 5,
    //   title: 'project.bandy.title',
    //   description: 'project.bandy.description',
    //   image: 'assets/images/bandy.webp',
    //   technologies: ['Astro'],
    //   demoLink: 'https://bandy-beryl.vercel.app/',
    // },
  ];

  totalProjects = signal<number>(Object.keys(this.projects).length);

  currentProjectData = computed(() => this.projects[this.currentProject()]);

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
