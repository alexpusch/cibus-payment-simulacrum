import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'cib-language-switch',
  templateUrl: './language-switch.component.html',
  styleUrls: ['./language-switch.component.css']
})
export class LanguageSwitchComponent {
  constructor(public languageService: LanguageService) { }
}
