import { Component } from '@angular/core';
import { CustomButton } from '../../../../common/custom-button/custom-button';

@Component({
  selector: 'app-best-sellers',
  imports: [CustomButton],
  templateUrl: './best-sellers.html',
  styleUrl: './best-sellers.scss',
})
export class BestSellers {
  sustainableStriderPrice = 150.0;
  distanceElitePrice = 140.0;
  distanceEliteOriginalPrice = 160.0;
  sprintChampPrice = 180.0;
  juniorSportPrice = 72.0;
  juniorSportOriginalPrice = 90.0;
}
