import { inject, Injectable, signal } from '@angular/core';

import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private translate = inject(TranslateService);

  currentLang = signal(localStorage.getItem('lang') || 'en');

  constructor() {
    this.translate.use(this.currentLang());
  }

  toggleLanguage() {
    const newLang = this.currentLang() === 'en' ? 'es' : 'en';
    this.currentLang.set(newLang);
    localStorage.setItem('lang', newLang);
    this.translate.use(newLang);
  }
}
