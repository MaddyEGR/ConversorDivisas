import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class Tab1Page {

  quetzales: number = 0;
  dolares: number | null = null;

  convertir() {
    const tipoCambio = 8;

    if (this.quetzales >= 0) {
      this.dolares = Number((this.quetzales / tipoCambio).toFixed(2));
    }
  }
}
