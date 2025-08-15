import { Component } from '@angular/core';
import productsData from '../../data/product.json';

@Component({
  selector: 'app-banner-card',
  imports: [],
  templateUrl: './banner-card.html',
  styleUrl: './banner-card.scss',
})
export class BannerCard {
  products = productsData;

  ngOnInit() {
    console.log(this.products);
  }
}
