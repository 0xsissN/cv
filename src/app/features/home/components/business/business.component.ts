import { Component, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { Business } from '../../../../shared/types/business.type';

@Component({
  selector: 'app-business',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './business.component.html',
  styleUrl: './business.component.css',
})
export class BusinessComponent {
  businesses = signal<Business[]>([
    {
      name: 'UPDS-TARIJA',
      image:
        'https://i.pinimg.com/originals/72/c4/1a/72c41aae895562dd9708cb05db4b4b9d.png',
    },
    {
      name: 'UPDS-TARIJA',
      image:
        'https://i.pinimg.com/originals/72/c4/1a/72c41aae895562dd9708cb05db4b4b9d.png',
    },
    {
      name: 'UPDS-TARIJA',
      image:
        'https://i.pinimg.com/originals/72/c4/1a/72c41aae895562dd9708cb05db4b4b9d.png',
    },
  ]);
}
