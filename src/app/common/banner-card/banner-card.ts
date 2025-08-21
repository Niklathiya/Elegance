import { Component, Input } from '@angular/core';
import { CustomButton } from '../custom-button/custom-button';

@Component({
  selector: 'app-banner-card',
  imports: [CustomButton],
  templateUrl: './banner-card.html',
  styleUrl: './banner-card.scss',
})
export class BannerCard {
  @Input() mainImg: string = '';
  @Input() hoverImg: string = '';
  @Input() title: string = '';
  @Input() price: string = '';
  @Input() discount: string = '';
  @Input() tag: string = '';
}
