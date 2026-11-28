import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { mailOutline, callOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  constructor() {
    addIcons({ mailOutline, callOutline });
  }
}