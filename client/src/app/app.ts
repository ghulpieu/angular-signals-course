import { Component, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatActionList, MatListItem, MatNavList } from '@angular/material/list';
import { MatSidenav, MatSidenavContainer } from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterOutlet } from '@angular/router';

import { LoadingIndicator } from './loading/loading';
import { Messages } from './messages/messages';
import { AuthService } from './services/auth-service';

@Component({
  selector: 'root',
  imports: [
    RouterOutlet,
    MatSidenavContainer,
    MatSidenav,
    MatActionList,
    MatListItem,
    MatNavList,
    MatIcon,
    RouterLink,
    MatToolbar,
    MatIconButton,
    LoadingIndicator,
    Messages,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  authService = inject(AuthService);

  isLoggedIn = this.authService.isLoggedIn;

  async onLogout(): Promise<void> {
    await this.authService.logout();
  }
}
