import { Component } from '@angular/core';
import { LoginService } from './login.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Listado de Personas';

  constructor(private loginService:LoginService) {}

  isAutenticado():boolean{
    return this.loginService.isAutenticado();
  }

  salir() {
    this.loginService.logout();
  }
}
