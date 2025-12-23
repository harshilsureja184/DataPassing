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

  newNameModel = '';
  newName = signal('');

  constructor() {
    effect(() => {
      console.log('Child effect -> name:', this.name());
    });

    effect(() => {
      console.log('Child effect -> age changed:', this.age());

      if (this.age() > 30) {
        console.log('Age is above 30');
      }
    });
  }

  submitName() {
    this.newName.set(this.newNameModel);
    this.nameChange.emit(this.newName());
  }
}
