import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./ui/navbar/navbar";
import { FooterComponent } from "./ui/footer/footer";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    FooterComponent
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}