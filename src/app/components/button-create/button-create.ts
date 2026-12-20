import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button-create',
  styleUrl: './button-create.css',
  templateUrl: './button-create.html',
})
export class ButtonCreate {
  type = input<'button' | 'submit'>('button')
  label = input('')
  readonly clicked = output<void>();
}
