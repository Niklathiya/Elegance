import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  marqueeTexts: string[] = [
    'Sports Shoes Bonanza! Perform better, look sharper.',
    'New Arrivals Alert! Fresh styles just dropped – Shop Now!',
    'Free Shipping on orders above ₹999 – Don’t Miss Out!',
    'Flat ₹500 OFF on your first purchase – Use Code: WELCOME500',
    'Follow us on social media',
  ];
}
