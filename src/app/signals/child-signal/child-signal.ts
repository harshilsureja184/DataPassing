import { Component, input, output, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child-signal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './child-signal.html',
})
export class ChildSignal {

  name = input.required<string>();
  age = input<number>(0);

  nameChange = output<string>();
  inc = output<void>();
  dec = output<void>();

  // bridge variable for ngModel
  newNameModel = '';

  newName = signal('');

  constructor() {
    effect(() => {
      console.log('Child hook -> inputs:', this.name(), this.age());
    });
  }

  submitName() {
    this.newName.set(this.newNameModel);
    console.log('Child -> submitting name:', this.newName());
    this.nameChange.emit(this.newName());
  }
}
