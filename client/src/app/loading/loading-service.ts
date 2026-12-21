import { Service, signal } from '@angular/core';

@Service()
export class LoadingService {
  readonly #loadingSignal = signal(false);

  readonly loading = this.#loadingSignal.asReadonly();

  loadingOn(): void {
    this.#loadingSignal.set(true);
  }

  loadingOff(): void {
    this.#loadingSignal.set(false);
  }
}
