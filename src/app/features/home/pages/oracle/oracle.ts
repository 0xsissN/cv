import { Component } from '@angular/core';

import { StartComponent } from '../../components/start/start.component';
import { SkillComponent } from '../../components/skill/skill.component';
import { ProjectComponent } from '../../components/project/project.component';
import { CertificationComponent } from '../../components/certification/certification.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { BusinessComponent } from '../../components/business/business.component';

@Component({
  selector: 'app-oracle',
  imports: [
    StartComponent,
    BusinessComponent,
    ProjectComponent,
    SkillComponent,
    CertificationComponent,
    FooterComponent,
  ],
  templateUrl: './oracle.html',
  styleUrl: './oracle.css',
})
export class Oracle {}
