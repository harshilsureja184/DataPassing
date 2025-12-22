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

  constructor() {
    effect(() => {
      console.log('Parent hook -> name:', this.name(), 'age:', this.age());
      console.log('Computed value:', this.com());
    });
  }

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
