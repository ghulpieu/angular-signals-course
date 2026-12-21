import { Service, signal } from '@angular/core';

import { IMessage, MessageSeverity } from '../models/message';

@Service()
export class MessagesService {
  readonly #messageSignal = signal<IMessage | null>(null);

  message = this.#messageSignal.asReadonly();

  showMessage(text: string, severity: MessageSeverity): void {
    this.#messageSignal.set({
      text,
      severity,
    });
  }

  clear(): void {
    this.#messageSignal.set(null);
  }
}
