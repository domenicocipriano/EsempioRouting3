import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ServiceContatti } from '../services/service-contatti';


@Component({
  selector: 'app-dettaglio',
  imports: [RouterLink],
  templateUrl: './dettaglio.html',
  styleUrl: './dettaglio.css'
})
export class Dettaglio {
  contatto: any;
  

  constructor(private route: ActivatedRoute, private servicecontatti: ServiceContatti ) {
    this.contatto = this.servicecontatti.getContatto(parseInt(this.route.snapshot.paramMap.get('id')!));
    console.log(this.contatto);
  }


}
