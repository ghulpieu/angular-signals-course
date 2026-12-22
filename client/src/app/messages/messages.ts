import { Component, inject } from '@angular/core';

import { MessagesService } from './messages-service';

@Component({
  selector: 'messages',
  styleUrl: './messages.scss',
  templateUrl: './messages.html',
  imports: [],
})
export class Messages {
  messageService = inject(MessagesService);

  message = this.messageService.message;

  onClose(): void {
    this.messageService.clear();
  }
}
