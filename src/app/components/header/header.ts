import { Component, output } from '@angular/core';
import { ButtonCreate } from '../button-create/button-create';

@Component({
  imports: [ButtonCreate],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  readonly openDialog = output<void>();
}
