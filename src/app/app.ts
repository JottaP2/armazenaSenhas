import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Dialog } from './components/dialog/dialog';
import type { CredentialData } from './components/dialog/dialog';
import { CredencialsCard } from './components/credencials-card/credencials-card';


@Component({
  imports: [RouterOutlet, Header, Dialog, CredencialsCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('armazenaSenhas');
  readonly credentials = signal<CredentialData[]>([]);

  addCredential(credential: CredentialData): void {
    this.credentials.update(current => [...current, credential]);
  }
}
