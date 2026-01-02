import { CommonModule, Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-watch-bricktales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './watch-bricktales.html',
  styleUrl: './watch-bricktales.css',
})
export class WatchBricktales implements OnInit {

  youtubeLink = 'https://www.youtube.com/@bricktalestv';
  rumbleLink = 'https://rumble.com/user/bricktalestv';
  spotifyLink = 'https://open.spotify.com/show/2vcd7SoGwilo1f0DMUOAH1?si=GolsXmUfQbmaNyj2mRqnbw';
  amazonMusicLink = 'https://music.amazon.com/podcasts/9de028b1-9784-42e9-b077-da43ec227b65/bricktales';
  pandoraLink = 'https://www.pandora.com/podcast/bricktales/PC:1001111431';
  applePodcastLink = 'https://podcasts.apple.com/us/podcast/bricktales/id1855737502';

  backgroundImage = 'bg-image.jpg';
  logoSrc = 'logo.png';
  tagline = 'The Digital Home For Urban History.';

constructor(
  private location: Location,
  private router: Router
) {}

 showDownloadPopup = true;

  ngOnInit() {
    this.router.events.subscribe((evt: any) => {
      if (evt instanceof NavigationEnd) {
        window.scrollTo(0, 0);
      }
    });

    // Optional delay for smoother UX
    setTimeout(() => {
      this.showDownloadPopup = true;
    }, 800);
  }

  closePopup(): void {
    this.showDownloadPopup = false;
  }

  goBack(): void {
    this.location.back();
  }
}
