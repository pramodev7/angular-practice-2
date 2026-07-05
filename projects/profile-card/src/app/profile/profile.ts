import { Component, input } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
})

export class Profile {
  id = input(0);
  name = input('');
  img = input('');
}
