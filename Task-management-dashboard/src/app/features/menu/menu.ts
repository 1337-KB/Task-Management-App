import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../services/auth';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.scss',
  templateUrl: './menu.html',
})
export class Menu {
  authService =  inject(Auth);
  isSidebarOpen = signal(false);

  toggleSidebar(){
    this.isSidebarOpen.set(!this.isSidebarOpen());
  }

  closeSidebar(){
    this.isSidebarOpen.set(false);
  }

  logout(){
    this.authService.logout();
  }
}