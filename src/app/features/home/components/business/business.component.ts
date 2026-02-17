import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Business {
  name: string;
  image: string;
}

@Component({
  selector: 'app-business',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './business.component.html',
  styleUrl: './business.component.css',
})
export class BusinessComponent {
  businesses: Business[] = [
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
  ];
}
