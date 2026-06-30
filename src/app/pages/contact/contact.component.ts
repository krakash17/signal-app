import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  name = '';
  email = '';
  subject = 'General Inquiry';
  message = '';
  submitted = signal(false);
  error = signal('');

  subjects = ['General Inquiry', 'Editorial Pitch', 'Advertising', 'Correction Request', 'Other'];

  submit() {
    this.error.set('');
    if (!this.name.trim() || !this.email.trim() || !this.message.trim()) {
      this.error.set('Please fill in your name, email, and message.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.email.trim())) {
      this.error.set('Please enter a valid email address.');
      return;
    }
    this.submitted.set(true);
  }

  resetForm() {
    this.name = '';
    this.email = '';
    this.subject = 'General Inquiry';
    this.message = '';
    this.submitted.set(false);
  }
}
