import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  constructor(private http: HttpClient) {}

  // Get all products
  getAllProducts() {
    return this.http.get('https://6a427aad7602860e652186fa.mockapi.io/demoapi/products');
  }

  // Get single product by ID
  getProductDetails(id: any) {
    return this.http.get(`https://6a427aad7602860e652186fa.mockapi.io/demoapi/products/${id}`);
  }
}