import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser, Location } from '@angular/common';

@Component({
  selector: 'app-privecy-policey',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './privecy-policey.html',
  styleUrls: ['./privecy-policey.css'],
})
export class PrivecyPolicey implements OnInit {
  constructor(
    private location: Location,
    private viewport: ViewportScroller,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
    
      setTimeout(() => {
        this.viewport.scrollToPosition([0, 0]);
      }, 0);
    }
  }

  goBack() {
    this.location.back();
  }

  backgroundImage = 'bg-image.jpg';
  logoSrc = 'logo.png';
  tagline = 'Privacy Policy.';
}
