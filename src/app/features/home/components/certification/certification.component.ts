import { Component, computed, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { TranslatePipe } from '@ngx-translate/core';

import { Certification } from '../../../../shared/types/certification.type';

@Component({
  selector: 'app-certification',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, TranslatePipe],
  templateUrl: './certification.component.html',
  styleUrl: './certification.component.css',
})
export class CertificationComponent {
  currentCert = signal<number>(0);

  certifications: Certification[] = [
    {
      id: 1,
      title: 'certification.icpc.2026.title',
      issuer: 'certification.icpc.2026.issuer',
      date: '2026',
      image: 'assets/images/icpc-2026.webp',
      badgeLink: 'assets/pdf/icpc-2026.pdf',
      description: 'certification.icpc.2026.description',
      color: 'bg-green-500',
    },
    {
      id: 2,
      title: 'certification.icpc.2025.title',
      issuer: 'certification.icpc.2025.issuer',
      date: '2025',
      image: 'assets/images/icpc-2025.webp',
      badgeLink: 'assets/pdf/icpc-2025.pdf',
      description: 'certification.icpc.2025.description',
      color: 'bg-blue-500',
    },
    {
      id: 3,
      title: 'certification.relational_database.2026.title',
      issuer: 'FreeCodeCamp',
      date: '2026',
      image: 'assets/images/freecodecamp.webp',
      badgeLink:
        'https://www.freecodecamp.org/certification/oracleshadow/relational-databases-v9',
      description: 'certification.relational_database.2026.description',
      color: 'bg-green-500',
    },
    {
      id: 4,
      title: 'certification.english_for_it_2.2026.title',
      issuer: 'certification.english_for_it_2.2026.issuer',
      date: '2026',
      image: 'assets/images/cisco.webp',
      badgeLink:
        'https://www.credly.com/badges/bd2d0ad3-55be-4cf3-8b88-b4f8d22be946',
      description: 'certification.english_for_it_2.2026.description',
      color: 'bg-orange-500',
    },
    {
      id: 5,
      title: 'certification.ieee.18.title',
      issuer: 'certification.ieee.18.issuer',
      date: '2024',
      image: 'assets/images/ieee_v18.webp',
      badgeLink: 'assets/pdf/ieee_v18.pdf',
      description: 'certification.ieee.18.description',
      color: 'bg-blue-500'
    }
  ];

  totalCerts = computed(() => Object.keys(this.certifications).length);

  currentCertData = computed(() => this.certifications[this.currentCert()]);

  certNumber = computed(() =>
    String(this.currentCertData().id).padStart(2, '0'),
  );

  indicatorRange = computed(() =>
    Array.from({ length: this.totalCerts() }, (_, i) => i),
  );

  nextCert(): void {
    this.currentCert.set((this.currentCert() + 1) % this.totalCerts());
  }

  prevCert(): void {
    this.currentCert.set(
      (this.currentCert() - 1 + this.totalCerts()) % this.totalCerts(),
    );
  }

  goToCert(index: number): void {
    this.currentCert.set(index);
  }
}
