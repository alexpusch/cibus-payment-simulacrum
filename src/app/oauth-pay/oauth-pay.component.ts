import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-oauth-pay',
  templateUrl: './oauth-pay.component.html',
  styleUrls: ['./oauth-pay.component.css']
})
export class OauthPayComponent {
  constructor(public languageService: LanguageService) { }
}
