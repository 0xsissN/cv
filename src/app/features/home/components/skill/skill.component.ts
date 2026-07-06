import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

import { Skill } from '../../../../shared/types/skill.type';

@Component({
  selector: 'app-skill',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './skill.component.html',
  styleUrl: './skill.component.css',
})
export class SkillComponent {
  skills: Skill[] = [
    {
      name: 'Angular',
      image: 'https://skillicons.dev/icons?i=angular',
    },
    {
      name: '.NET',
      image: 'https://skillicons.dev/icons?i=dotnet',
    },
    {
      name: 'Git',
      image: 'https://skillicons.dev/icons?i=git',
    },
    {
      name: 'C++',
      image: 'https://skillicons.dev/icons?i=cpp',
    },
    {
      name: 'MySQL',
      image: 'https://skillicons.dev/icons?i=mysql',
    },
    {
      name: 'Docker',
      image: 'https://skillicons.dev/icons?i=docker',
    },
    {
      name: 'Github',
      image: 'https://skillicons.dev/icons?i=github',
    },
  ];
}
