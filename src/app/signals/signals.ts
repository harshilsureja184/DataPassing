import { Component, signal, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildSignal } from './child-signal/child-signal';

@Component({
  selector: 'app-signals',
  standalone: true,
  imports: [CommonModule, ChildSignal],
  templateUrl: './signals.html',
})
export class Signals {

  name = signal('Harshil');

  age = signal(25);

  com = computed(() => this.name() + " " + this.age());

  changeName(newName: string) {
    this.name.set(newName);
  }

  incrementAge() {
    this.age.update(a => a + 1);
  }

  decrementAge() {
    this.age.update(a => a - 1);
  }
}
