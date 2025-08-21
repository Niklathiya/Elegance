import { Component } from '@angular/core';
import { Banner } from './homeComponent/banner/banner';
import { BestSellers } from './homeComponent/best-sellers/best-sellers';
import { KidsStyle } from './homeComponent/kids-style/kids-style';

@Component({
  selector: 'app-home',
  imports: [Banner, BestSellers, KidsStyle],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
