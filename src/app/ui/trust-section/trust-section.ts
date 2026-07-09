import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


interface TrustItem {
  icon: string;
  title: string;
  desc: string;
  colorClass: string;
}

@Component({
  selector: 'app-trust-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'trust-section.html',
  styleUrls: ['trust-section.css']
})
export class TrustSectionComponent {
  trustItems: TrustItem[] = [
    { icon: 'ti-truck-delivery', title: 'Free Delivery',   desc: 'On all orders above ₹499',       colorClass: 'blue'  },
    { icon: 'ti-refresh',        title: 'Easy Returns',    desc: '7-day hassle-free returns',       colorClass: 'green' },
    { icon: 'ti-shield-check',   title: 'Secure Payment',  desc: 'SSL encrypted checkout',          colorClass: 'amber' },
    { icon: 'ti-headset',        title: '24/7 Support',    desc: "We're here whenever you need us", colorClass: 'red'   },
  ];
}