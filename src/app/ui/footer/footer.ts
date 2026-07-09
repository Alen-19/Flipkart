import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Contact Us', path: '/contact' },
  ];

  categories = [
    { label: 'Men\'s Fashion', path: '/category/mens-fashion' },
    { label: 'Women\'s Fashion', path: '/category/womens-fashion' },
    { label: 'Footwear', path: '/category/footwear' },
    { label: 'Electronics', path: '/category/electronics' },
  ];

  socialLinks = [
    { icon: 'ti-brand-facebook', url: 'https://facebook.com' },
    { icon: 'ti-brand-instagram', url: 'https://instagram.com' },
    { icon: 'ti-brand-twitter', url: 'https://twitter.com' },
    { icon: 'ti-brand-linkedin', url: 'https://linkedin.com' },
  ];
}