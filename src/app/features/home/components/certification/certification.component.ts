import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { Certification } from '../../../../shared/types/certification.type';

@Component({
  selector: 'app-certification',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './certification.component.html',
  styleUrl: './certification.component.css',
})
export class CertificationComponent {
  currentCert = 0;

  certifications: Record<number, Certification> = {
    0: {
      id: 1,
      title:
        'Participant of the International Collegiate Programming Contest (ICPC-2025)',
      issuer: 'ICPC-2025',
      date: '2025',
      image: 'assets/images/icpc.webp',
      badgeLink: 'assets/pdf/icpc.pdf',
      description:
        'As a participant in the International Collegiate Programming Contest (ICPC), I engaged in one of the most prestigious and competitive programming contests in the world. This experience involved solving complex algorithmic and computational problems under strict time constraints, working as part of a team to design efficient, optimized, and logically sound solutions.',
      skills: 'Algorithms, Data Structures, Programming',
      color: 'bg-blue-500',
    },
    1: {
      id: 2,
      title: 'Relational Database',
      issuer: 'FreeCodeCamp',
      date: '2026',
      image:
        'https://cdn.neow.in/news/images/uploaded/2021/03/1615067291_freecodecamp_story.jpg',
      badgeLink:
        'https://www.freecodecamp.org/certification/oracleshadow/relational-databases-v9',
      description:
        'This certification validates my understanding of relational databases, including SQL, database design, and data management principles. It demonstrates my ability to work with databases and manage data effectively.',
      skills: 'SQL',
      color: 'bg-green-500',
    },
    2: {
      id: 3,
      title: 'English for IT 2',
      issuer: 'Cisco Networking Academy',
      date: '2026',
      image:
        'https://www.pue.es/Areas/Academy/Resources/Images/Sections/Programs/Cisco/og-cisco.png',
      badgeLink:
        'https://www.credly.com/badges/bd2d0ad3-55be-4cf3-8b88-b4f8d22be946',
      description:
        'English for IT 2 is an advanced course focused on developing professional English communication skills specifically for the Information Technology field. The course emphasizes technical vocabulary, documentation writing, formal emails, presentations, and effective communication within software development and business environments.',
      skills: 'English, IT',
      color: 'bg-orange-500',
    },
    3: {
      id: 4,
      title: 'Legacy Javascript Algorithms and Data Structures',
      issuer: 'FreeCodeCamp',
      date: '2024',
      image:
        'https://cdn.neow.in/news/images/uploaded/2021/03/1615067291_freecodecamp_story.jpg',
      badgeLink:
        'https://www.freecodecamp.org/certification/oracleshadow/javascript-algorithms-and-data-structures',
      description:
        'This certification validates my understanding of JavaScript algorithms and data structures. It demonstrates my ability to work with JavaScript and manage data effectively.',
      skills: 'JavaScript',
      color: 'bg-red-600',
    },
  };

  totalCerts = Object.keys(this.certifications).length;

  get currentCertData(): Certification {
    return this.certifications[this.currentCert];
  }

  nextCert(): void {
    this.currentCert = (this.currentCert + 1) % this.totalCerts;
  }

  prevCert(): void {
    this.currentCert =
      (this.currentCert - 1 + this.totalCerts) % this.totalCerts;
  }

  goToCert(index: number): void {
    this.currentCert = index;
  }

  getSkillsArray(): string[] {
    return this.currentCertData.skills.split(', ');
  }

  getCertNumber(): string {
    return String(this.currentCertData.id).padStart(2, '0');
  }

  getIndicatorRange(): number[] {
    return Array.from({ length: this.totalCerts }, (_, i) => i);
  }
}
