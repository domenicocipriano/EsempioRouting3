import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceContatti {
  contatti = [
    { id: 1, nome: 'Mario', cognome: 'Rossi',eta: 30, indirizzo: { via: 'Via Roma 1', citta: 'Roma', cap: '00100' } },
    { id: 2, nome: 'Luigi', cognome: 'Bianchi', eta: 25, indirizzo: { via: 'Via Milano 2', citta: 'Milano', cap: '20100' } },
    { id: 3, nome: 'Giovanni', cognome: 'Verdi', eta: 40, indirizzo: { via: 'Via Napoli 3', citta: 'Napoli', cap: '80100' } }
   
  ];

  constructor() { }

  getContatti() {
    return this.contatti;
  }

  getContatto(index: number) {
    return this.contatti[index-1];
  }
  
}
