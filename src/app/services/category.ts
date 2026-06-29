import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private apiUrl = 'https://api.escuelajs.co/api/v1/categories';

  constructor(private http: HttpClient) {}

  getCategories() {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(categories =>
        categories
          .filter(cat =>
            cat.name?.length > 2 &&
            cat.image?.startsWith('http') &&
            /^[a-zA-Z\s&]+$/.test(cat.name)
          )
          .slice(0, 5)   // take only first 5 clean results
      )
    );
  }
}