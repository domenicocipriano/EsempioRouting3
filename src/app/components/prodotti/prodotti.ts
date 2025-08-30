import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Dettaglio } from "../dettaglio/dettaglio";

@Component({
  selector: 'app-prodotti',
  imports: [CommonModule, Dettaglio],
  templateUrl: './prodotti.html',
  styleUrl: './prodotti.css'
})
export class Prodotti {
  prodotti = [
    {id: 1, nome: 'Televisore', prezzo: 1000},
    {id: 2, nome: 'Smartphone', prezzo: 800},
    {id: 3, nome: 'Tablet', prezzo: 600}
  ]

}
