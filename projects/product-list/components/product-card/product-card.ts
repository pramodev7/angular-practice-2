import { ProductType } from './../../models/ProductType';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  // productEntries(){
  //   return Object.entries(this.product());  // This doesn't print nested object rating object's values
  // }

  product = input.required<ProductType>();

  itemAdd = output<ProductType>();

  onPurchase(prod: ProductType){
    this.itemAdd.emit(prod)
  }
}
