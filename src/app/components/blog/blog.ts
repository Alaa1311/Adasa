import { Component } from '@angular/core';
import { Main } from '../main/main';
import { Post } from '../../interface/post';
import { posts } from '../../posts.json';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-blog',
  imports: [Main,NgxPaginationModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {


  page: number = 1;
  categories = [
    'جميع المقالات',
    'إضاءة',
    'بورتريه',
    'مناظر طبيعية',
    'تقنيات',
    'معدات'
  ];
  posts: Post[] = posts;

filteredPosts: Post[] = this.posts;
  
 
  selectedCategory = 'جميع المقالات';
  
  filterPosts(category: string): void {

    this.selectedCategory = category;

    this.filteredPosts = category === 'جميع المقالات'
        ? this.posts
      : this.posts.filter(p => p.category === category);
      this.page = 1;
}
}
