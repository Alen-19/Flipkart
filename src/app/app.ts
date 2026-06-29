import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./ui/navbar/navbar";
import { Carousel } from "./ui/carousel/carousel";
import { Categories } from "./ui/categories/categories";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    Carousel,
    Categories
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}