import { Component } from '@angular/core';
import { BannerCard } from '../../../../common/banner-card/banner-card';
import { CustomButton } from '../../../../common/custom-button/custom-button';

@Component({
  selector: 'app-kids-style',
  imports: [BannerCard, CustomButton],
  templateUrl: './kids-style.html',
  styleUrl: './kids-style.scss',
})
export class KidsStyle {
  marqueeTexts: string[] = [
    'Sports Shoes Bonanza! Perform better, look sharper.',
    'New Arrivals Alert! Fresh styles just dropped – Shop Now!',
    'Free Shipping on orders above ₹999 – Don’t Miss Out!',
    'Flat ₹500 OFF on your first purchase – Use Code: WELCOME500',
    'Follow us on social media',
  ];
}
