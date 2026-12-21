import { Component, input, signal } from '@angular/core';
import type { CredentialData } from '../dialog/dialog';
import { ButtonCreate } from '../button-create/button-create';

@Component({
  imports:[ButtonCreate],
  selector: 'app-credencials-card',
  templateUrl: './credencials-card.html',
  styleUrl: './credencials-card.css',
})
export class CredencialsCard {
  readonly credential = input.required<CredentialData>();
  readonly passwordVisible = signal(false);

}
