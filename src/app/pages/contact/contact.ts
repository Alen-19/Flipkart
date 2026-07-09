import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactInfo = [
    { icon: 'ti-map-pin', label: 'Address', value: 'Klipkart Buildings Alyssa, Begonia & Clover, Embassy Tech Village, Outer Ring Road, Bengaluru, Karnataka - 560103' },
    { icon: 'ti-mail',    label: 'Email',   value: 'support@klipkart.com' },
    { icon: 'ti-phone',   label: 'Phone',   value: '+91 98765 43210' },
    { icon: 'ti-clock',   label: 'Hours',   value: 'Mon–Sat, 9am – 6pm' },
  ];

  socialLinks = [
    { icon: 'ti-brand-facebook',  url: '#' },
    { icon: 'ti-brand-instagram', url: '#' },
    { icon: 'ti-brand-twitter',   url: '#' },
    { icon: 'ti-brand-linkedin',  url: '#' },
  ];
}