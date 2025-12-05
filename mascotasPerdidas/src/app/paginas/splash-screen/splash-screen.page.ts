import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-splash-screen',
  templateUrl: './splash-screen.page.html',
  styleUrls: ['./splash-screen.page.scss'],
  standalone: false
})
export class SplashScreenPage implements OnInit {

  constructor(private nav: NavController) { }

  ngOnInit() {
    setTimeout(() => {
     this.nav.navigateRoot('/home');
    }, 4000);
  }

}
