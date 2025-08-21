import { Component } from '@angular/core';
import { BannerCard } from '../../../../common/banner-card/banner-card';
import { CustomButton } from '../../../../common/custom-button/custom-button';

@Component({
  selector: 'app-banner',
  imports: [BannerCard, CustomButton],
  templateUrl: './banner.html',
  styleUrl: './banner.scss'
})
export class Banner {

}
