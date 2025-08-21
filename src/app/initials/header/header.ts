import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CustomButton } from '../../common/custom-button/custom-button';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CustomButton],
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
