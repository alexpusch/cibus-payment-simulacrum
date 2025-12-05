import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-charged-amount',
  templateUrl: './charged-amount.component.html',
  styleUrls: ['./charged-amount.component.css']
})
export class ChargedAmountComponent {
  constructor(public languageService: LanguageService) { }
}
