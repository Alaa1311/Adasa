import { Component } from '@angular/core';

import { Button } from './../button/button';
import { Post } from '../../interface/post';
import { posts } from '../../posts.json';
import { Categories } from './components/categories/categories';
import { Main } from '../main/main';
import { StatCard } from '../stat-card/stat-card';

@Component({
  selector: 'app-home',
  imports: [Button, Categories, Main, StatCard],
  
templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {


 posts: Post[] =posts;
}
