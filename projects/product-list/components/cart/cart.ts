import { Component, input } from '@angular/core';
import { ProductType } from '../../models/ProductType';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
})
export class Cart {

  cartItems = input<ProductType[]>([]);

}

