import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Import ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  categories: any[] = [];

  // 2. Inject cdr into the constructor
  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe((data: any) => {
      this.categories = data;
      this.cdr.detectChanges(); // 3. Now this will safely trigger a UI refresh
      console.log(data);
    });
  }
}
