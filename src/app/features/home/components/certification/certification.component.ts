import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Certification } from '../../../../shared/types/certification.type';

@Component({
  selector: 'app-certification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certification.component.html',
  styleUrl: './certification.component.css',
})
export class CertificationComponent {
  currentCert = 0;
  totalCerts = 3;

  certifications: { [key: number]: Certification } = {
    0: {
      id: 1,
      title:
        'Participant of the International Collegiate Programming Contest (ICPC)',
      issuer: 'ICPC',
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
    2: {
      id: 3,
      title: 'Legacy Javascript Algorithms and Data Structures',
      issuer: 'FreeCodeCamp',
      date: '2024',
      image:
        'https://cdn.neow.in/news/images/uploaded/2021/03/1615067291_freecodecamp_story.jpg',
      badgeLink:
        'https://www.freecodecamp.org/certification/OracleShadow/javascript-algorithms-and-data-structures',
      description: 'Advanced proficiency in JavaScript.',
      skills: 'JavaScript',
      color: 'bg-red-600',
    },
  };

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
