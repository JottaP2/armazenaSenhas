import { Component, ElementRef, OnInit, output, ViewChild } from '@angular/core';
import { ButtonCreate } from '../button-create/button-create';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface CredentialData {
  secretaria: string;
  setor: string;
  email: string;
  password: string;
}

@Component({
  imports: [ButtonCreate, ReactiveFormsModule],
  selector: 'app-dialog',
  styleUrl: './dialog.css',
  templateUrl: './dialog.html',
})


export class Dialog implements OnInit {
  dialogForm: FormGroup = new FormGroup({});

  @ViewChild('dialogElement', { static: true }) dialogElement!: ElementRef<HTMLDialogElement>;
  readonly saved = output<CredentialData>();

  ngOnInit(): void {
    this.initilizeForm()
  }

  saveForm(): void {
    this.dialogForm.markAllAsTouched();
    if (this.dialogForm.invalid) {
      return
    }


    this.saved.emit(this.dialogForm.getRawValue());
    this.dialogForm.reset();
    this.close();
  }

  constructor(private fb: FormBuilder) { }

  initilizeForm() {
    this.dialogForm = this.fb.group({
      secretaria: ['', [Validators.required]],
      setor: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    }


    )
  }

  open(): void {
    this.dialogElement.nativeElement.showModal();
  }

  close(): void {
    this.dialogElement.nativeElement.close();
  }
}
