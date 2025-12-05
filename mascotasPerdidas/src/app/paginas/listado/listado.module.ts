import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListadoPageRoutingModule } from './listado-routing.module';

import { ListadoPage } from './listado.page';
import { ItemcardComponent } from 'src/app/componentes/itemcard/itemcard.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ItemcardComponent,
    ListadoPageRoutingModule
  ],
  declarations: [ListadoPage]
})
export class ListadoPageModule {}
