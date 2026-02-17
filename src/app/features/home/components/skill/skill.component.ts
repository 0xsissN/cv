import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  image?: string;
  gradient: string;
  isText?: boolean;
  text?: string;
}

@Component({
  selector: 'app-skill',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill.component.html',
  styleUrl: './skill.component.css',
})
export class SkillComponent {
  skills: Skill[] = [
    {
      name: 'Angular',
      image: 'https://skillicons.dev/icons?i=angular',
      gradient: 'bg-linear-to-br from-red-500 to-red-700',
    },
    {
      name: '.NET',
      image: 'https://skillicons.dev/icons?i=dotnet',
      gradient: 'bg-linear-to-br from-purple-600 to-purple-800',
    },
    {
      name: 'TypeScript',
      image: 'https://skillicons.dev/icons?i=ts',
      gradient: 'bg-linear-to-br from-blue-500 to-blue-700',
    },
    {
      name: 'Git',
      image: 'https://skillicons.dev/icons?i=git',
      gradient: 'bg-linear-to-br from-pink-500 to-pink-700',
    },
    {
      name: 'C++',
      image: 'https://skillicons.dev/icons?i=cpp',
      gradient: 'bg-linear-to-br from-blue-500 to-blue-700',
    },
    {
      name: 'MySQL',
      image: 'https://skillicons.dev/icons?i=mysql',
      gradient: 'bg-linear-to-br from-pink-500 to-pink-700',
    },
  ];
}
