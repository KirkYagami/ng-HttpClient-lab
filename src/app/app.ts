import { Component } from '@angular/core';
import { Users } from './components/users/users/users';
import { UserDetail } from './components/user-detail/user-detail/user-detail';

@Component({
  selector: 'app-root',
  imports: [Users, UserDetail],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}