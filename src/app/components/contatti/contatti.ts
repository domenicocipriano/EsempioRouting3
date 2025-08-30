import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { ServiceContatti } from '../services/service-contatti';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contatti',
  imports: [CommonModule,RouterLink],
  templateUrl: './contatti.html',
  styleUrl: './contatti.css'
})
export class Contatti {
  cont: any;

  constructor(private servicecontatti: ServiceContatti) {
    this.cont = this.servicecontatti.getContatti();
  }

}
