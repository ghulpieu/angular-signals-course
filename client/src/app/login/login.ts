import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { MessagesService } from '../messages/messages-service';
import { AuthService } from '../services/auth-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private messagesService = inject(MessagesService);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: [''],
    password: [''],
  });

  async onLogin(): Promise<void> {
    try {
      const { email, password } = this.form.value;
      if (!email || !password) {
        this.messagesService.showMessage('Enter an email and password', 'error');
        return;
      }
      await this.authService.login(email, password);
      await this.router.navigate(['/home']);
    } catch (err) {
      console.error(err);
      this.messagesService.showMessage('Login failed, please try again', 'error');
    }
  }
}
