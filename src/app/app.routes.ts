import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Blog } from './components/blog/blog';
import { About } from './components/about/about';

export const routes: Routes = [
    {   path: '',  redirectTo: 'home',  pathMatch: 'full'  },
    {  path: 'home', component: Home },
    {   path: 'blog',   component: Blog  },
    { path: 'about',  component: About  },
    {  path: '**',  redirectTo: 'home' }
];