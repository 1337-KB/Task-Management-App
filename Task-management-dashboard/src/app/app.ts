import { Component, inject, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './features/menu/menu';
import { Router } from '@angular/router';
import { Auth } from './services/auth';

@Component({
  imports: [RouterOutlet, Menu],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Task-management-dashboard');
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  @ViewChild(Menu) menu!: Menu;

  toggleSidebar(){
    if(this.menu){
      this.menu.toggleSidebar();
    }
  }

  logout(){
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}