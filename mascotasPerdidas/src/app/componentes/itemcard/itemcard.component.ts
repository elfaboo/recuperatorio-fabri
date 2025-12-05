import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { Mascota } from 'src/app/shared/clases/mascota';

@Component({
  selector: 'app-itemcard',
  templateUrl: './itemcard.component.html',
  styleUrls: ['./itemcard.component.scss'],
  imports: [CommonModule, IonicModule]
})

export class ItemcardComponent  implements OnInit {

  @Input() mascota?: Mascota; 

  constructor(private nav: NavController) { }

  ngOnInit() {}

  verDetalles(){
    this.nav.navigateForward("listado/"+ this.mascota?.id);
  }


}
