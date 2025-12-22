import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, SimpleChange } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './child1.html'
})
export class Child1 implements OnChanges {

  @Input() contact: any = {
    name: '',
    email: '',
    phone: '',
    city: ''
  };

  @Output() save = new EventEmitter<any>();

  onSave() {
    this.save.emit({ ...this.contact });
  }

  ngOnChanges(changes :SimpleChanges): void {
    if (changes['email'])
    {
      console.log("Email Change")
    }
  }


}
