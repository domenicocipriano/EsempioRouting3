import { Routes } from '@angular/router';
import { Prodotti } from './components/prodotti/prodotti';
import { Home } from './components/home/home';
import { Contatti } from './components/contatti/contatti';
import { Contattouno } from './components/contattouno/contattouno';
import { Dettagliocontatto } from './components/dettagliocontatto/dettagliocontatto';
import { Dettaglio } from './components/dettaglio/dettaglio';


export const routes: Routes = [
    {path: '', component: Home},
    {path: 'prodotti',component: Prodotti},
    {path: 'contatti', component: Contatti},
    {path: 'contatti/dettaglio',component: Dettagliocontatto, children: [
        {path: 'contattouno', component: Contattouno},
        {path: ':id', component: Dettaglio}
    ]}
        

];
