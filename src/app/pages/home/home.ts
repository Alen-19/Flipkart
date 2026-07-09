import { Component } from '@angular/core';
import { Carousel } from "../../ui/carousel/carousel";
import { Categories } from "../../ui/categories/categories";
import { TrustSectionComponent } from "../../ui/trust-section/trust-section";

@Component({
  selector: 'app-home',
  imports: [Carousel, Categories, TrustSectionComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
