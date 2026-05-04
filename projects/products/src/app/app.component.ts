import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-products-root',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  @Input() title = 'Produtos';
  @Output() navigate = new EventEmitter<string>();

  goToDetails() {
    this.navigate.emit('/details');
  }
}
