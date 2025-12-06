import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { OauthComponent } from './oauth/oauth.component';
import { OauthHeaderComponent } from './oauth-header/oauth-header.component';
import { OauthPayComponent } from './oauth-pay/oauth-pay.component';
import { ChargedAmountComponent } from './charged-amount/charged-amount.component';
import { OrderSplitComponent } from './order-split/order-split.component';
import { ToggleButtonComponent } from './toggle-button/toggle-button.component';
import { LanguageSwitchComponent } from './language-switch/language-switch.component';
import { ClickOutsideDirective } from './click-outside.directive';

@NgModule({
  declarations: [
    AppComponent,
    OauthComponent,
    OauthHeaderComponent,
    OauthPayComponent,
    ChargedAmountComponent,
    OrderSplitComponent,
    ToggleButtonComponent,
    LanguageSwitchComponent,
    ClickOutsideDirective
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot([]),
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
