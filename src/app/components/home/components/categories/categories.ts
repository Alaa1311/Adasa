import { Component } from '@angular/core';
import { Button } from '../../../button/button';

@Component({
  selector: 'app-categories',
  imports: [Button],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {


 categories = [
    {
      id: 1,
      name: 'إضاءة',
      count: 3,
      icon: 'fa-solid fa-sun'
    },
    {
      id: 2,
      name: 'بورتريه',
      count: 3,
      icon: 'fa-solid fa-user'
    },
    {
      id: 3,
      name: 'مناظر طبيعية',
      count: 2,
      icon: 'fa-solid fa-mountain-sun'
    },
    {
      id: 4,
      name: 'تقنيات',
      count: 5,
      icon: 'fa-solid fa-sliders'
    },
    {
      id: 5,
      name: 'معدات',
      count: 3,
      icon: 'fa-solid fa-gear'
    }
  ];

}
