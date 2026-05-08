import { Component, inject } from '@angular/core';

import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-start',
  imports: [TranslatePipe],
  templateUrl: './start.component.html',
  styleUrl: './start.component.css',
})
export class StartComponent {
  private languageService = inject(LanguageService);

  changeLanguage() {
    this.languageService.toggleLanguage();
  }
}
