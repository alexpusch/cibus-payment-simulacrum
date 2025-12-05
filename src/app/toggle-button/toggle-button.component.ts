import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-toggle-button',
  templateUrl: './toggle-button.component.html',
  styleUrls: ['./toggle-button.component.css']
})
export class ToggleButtonComponent {
  checked = false;
  @Output() changed = new EventEmitter<boolean>();

  toggle() {
    this.checked = !this.checked;
    this.changed.emit(this.checked);
  }
}
