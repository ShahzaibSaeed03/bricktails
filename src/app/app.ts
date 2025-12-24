import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from "./components/share/footer/footer";
import { Title, Meta } from '@angular/platform-browser';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.title.setTitle('Bricktales');

    this.meta.addTags([
      {
        name: 'description',
        content:
          'Bricktales is the digital home for urban history. We dissect the lives of historical and contemporary urban figures rising from the ground up.',
      },
      { property: 'og:title', content: 'Bricktales' },
      {
        property: 'og:description',
        content:
          'Bricktales is the digital home for urban history. We dissect the lives of historical and contemporary urban figures rising from the ground up.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://bricktales.tv/' },
      { property: 'og:image', content: 'https://bricktales.tv/logo.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Bricktales' },
      {
        name: 'twitter:description',
        content:
          'Bricktales is the digital home for urban history. We dissect the lives of historical and contemporary urban figures rising from the ground up.',
      },
      { name: 'twitter:image', content: 'https://bricktales.tv/logo.jpg' },
    ]);
  }
}