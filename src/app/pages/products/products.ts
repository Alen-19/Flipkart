import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Card } from '../../ui/card/card';
import { ApiService } from '../../services/product';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Product implements OnInit {

  data: any[] = [];

  constructor(private api: ApiService,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.api.getAllProducts().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
      console.log(this.data);
    });
  }
}