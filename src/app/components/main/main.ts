import { Component, input } from '@angular/core';
import { Button } from '../button/button';

@Component({
  selector: 'app-main',
  imports: [Button],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {


    badge = input<string>('');
  title = input<string>('');
  highlight = input<string>('');
  subtitle = input<string>('');
  description = input<string>('');
}
