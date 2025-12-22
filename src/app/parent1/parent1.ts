import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Child1 } from './child1/child1';

@Component({
  selector: 'app-parent1',
  standalone: true,
  imports: [CommonModule, Child1],
  templateUrl: './parent1.html'
})
export class Parent1 {

  contacts: any[] = [
    {
      name: 'hemal',
      email: 'hemal@gmail.com',
      phone: '9876500210',
      city: 'Junagadh'
    },
    {
      name: 'Shivam',
      email: 'shivam@gmail.com',
      phone: '9129956780',
      city: 'Vapi'
    },
    {
      name: 'Rahul',
      email: 'rahul@gmail.com',
      phone: '9019345678',
      city: 'Valsad'
    },
    {
      name: 'Rakesh',
      email: 'rakesh@gmail.com',
      phone: '9088776655',
      city: 'Surat'
    }
  ];

  selectedIndex: number | null = null;

  openAdd() {
    this.selectedIndex = null;
  }

  openEdit(index: number) {
    this.selectedIndex = index;
  }

  saveContact(contact: any) {
    if (this.selectedIndex === null) {
      this.contacts.push({ ...contact });
    } else {
      this.contacts[this.selectedIndex] = { ...contact };
    }
  }


  deleteContact(index: number) {
    this.contacts.splice(index, 1);
  }
} 