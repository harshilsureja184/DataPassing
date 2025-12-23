import { Component, input, output, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './child1.html'
})
export class Child1 {

  contact = input<any>({
    name: '',
    email: '',
    phone: '',
    city: ''
  });

  save = output<any>();

  formContact = signal({
    name: '',
    email: '',
    phone: '',
    city: ''
  });

  constructor() {
    effect(() => {
      const incoming = this.contact();
      const current = this.formContact();

      if (
        incoming.name !== current.name ||
        incoming.email !== current.email ||
        incoming.phone !== current.phone ||
        incoming.city !== current.city
      ) {
        this.formContact.set({ ...incoming });
        console.log('Child effect -> contact synced');
      }
    });
  }

  onSave() {
    this.save.emit({ ...this.formContact() });
  }
}
