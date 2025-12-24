import { Routes } from '@angular/router';
import { BrickTales } from './components/brick-tales/brick-tales';
import { PrivecyPolicey } from './components/privecy-policey/privecy-policey';
import { WatchBricktales } from './components/watch-bricktales/watch-bricktales';

export const routes: Routes = [
    { path: '', component: BrickTales, pathMatch: 'full' },
    { path: 'home', component: BrickTales, pathMatch: 'full' },

    { path: "privacy-policy", component: PrivecyPolicey },
    { path: "watch-bricktales", component: WatchBricktales }


];
