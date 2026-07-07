import { ProductCard } from './../../components/product-card/product-card';
import { Cart } from './../../components/cart/cart';
import { Component, signal } from '@angular/core';
import productsData from '../../data/products.json'
import { ProductType } from '../../models/ProductType';
import { escapeRegExp } from '@angular/compiler';

@Component({
  selector: 'app-root',
  imports: [Cart, ProductCard],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('product-list');
  protected readonly products = productsData;

  // addedProduct = signal<ProductType|null>(null)

  allProducts = signal<ProductType[]>([]);

  addToCart(prod: ProductType){
    this.allProducts.update( items => {
      const existingProd = items.some(existing => existing.id === prod.id);
      if(existingProd) return items;

      return [...items, prod];
    })
  }
  onClear(){
    this.allProducts.set([])
  }
}
