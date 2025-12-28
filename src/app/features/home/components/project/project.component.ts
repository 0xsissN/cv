import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Project } from '../../../../shared/types/project.type';

@Component({
  selector: 'app-project',
  imports: [CommonModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent {
  currentProject = 0;
  totalProjects = 5;

  projects: { [key: number]: Project } = {
    0: {
      id: 1,
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce solution built with Angular and .NET Core. Features include real-time inventory management, secure payment processing, and an intuitive admin dashboard.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      category: 'Web App',
      categoryColor: 'bg-orange-500',
      technologies: 'Angular, .NET Core, SQL Server, Stripe',
      demoLink: '#',
    },
    1: {
      id: 2,
      title: 'Task Management System',
      description:
        'A collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features. Built for maximum productivity.',
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      category: 'SaaS',
      categoryColor: 'bg-purple-600',
      technologies: 'React, Node.js, MongoDB, Socket.io',
      demoLink: '#',
    },
    2: {
      id: 3,
      title: 'Analytics Dashboard',
      description:
        'A comprehensive analytics platform with real-time data visualization, custom reports, and AI-powered insights. Designed for data-driven decision making.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      category: 'Dashboard',
      categoryColor: 'bg-blue-600',
      technologies: 'Angular, TypeScript, D3.js, Python',
      demoLink: '#',
    },
    3: {
      id: 4,
      title: 'Mobile Banking App',
      description:
        'A secure mobile banking application with biometric authentication, instant transfers, and expense tracking. Built with cutting-edge mobile technologies.',
      image:
        'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      category: 'Mobile App',
      categoryColor: 'bg-green-600',
      technologies: 'React Native, Node.js, PostgreSQL, JWT',
      demoLink: '#',
    },
    4: {
      id: 5,
      title: 'AI Content Generator',
      description:
        'An intelligent content creation platform powered by AI. Generate blog posts, social media content, and marketing copy with advanced language models.',
      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
      category: 'AI Tool',
      categoryColor: 'bg-pink-600',
      technologies: 'Angular, Claude AI, Python, FastAPI',
      demoLink: '#',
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
