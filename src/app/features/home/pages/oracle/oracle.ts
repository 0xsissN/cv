import { Component } from '@angular/core';

import { StartComponent } from '../../components/start/start.component';
import { SkillComponent } from '../../components/skill/skill.component';
import { ProjectComponent } from '../../components/project/project.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { CertificationComponent } from '../../components/certification/certification.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-oracle',
  imports: [
    StartComponent,
    SkillComponent,
    ProjectComponent,
    ExperienceComponent,
    CertificationComponent,
    FooterComponent,
  ],
  templateUrl: './oracle.html',
  styleUrl: './oracle.css',
})
export class Oracle {}
