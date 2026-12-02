import { Component } from '@angular/core';
import { StatCard } from '../stat-card/stat-card';
import { Main } from '../main/main';
import { posts } from '../../posts.json';
 
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-about',
  imports: [StatCard, Main, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

authors = posts
    .map(p => p.author)
    .filter((author, index, arr) =>
        arr.findIndex(a => a.name === author.name) === index
    );
}
