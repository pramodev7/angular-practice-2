import { environment } from './../environments/environment';
import { Component, signal } from '@angular/core';
import { Profile } from './profile/profile';

class ProfData{
  id: number = 0;
  name: string = '';
  img: string = '';

  constructor(id: number, name: string, img: string){
    this.id = id;
    this.name = name;
    this.img = img;
  }
};
@Component({
  selector: 'app-root',
  imports: [Profile],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('profile-card');

  profiles: ProfData[] = [
    new ProfData(1, 'Prithvi', environment.prithvi),
    new ProfData(2, 'Chand', environment.chand),
    new ProfData(3, 'Saraswathi', environment.saraswathi),
    new ProfData(4, 'Leena', environment.leena),
    new ProfData(5, 'Pankaj', environment.pankaj),
    new ProfData(6, 'Bhuvan', environment.bhuvan),
    new ProfData(7, 'Pramod', environment.pramod)
  ]
}
