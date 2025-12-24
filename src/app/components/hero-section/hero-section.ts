import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-hero-section',
  imports: [CommonModule, RouterLink],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  /**
   * Path of background image (put it in assets)
   * e.g. 'assets/images/brick-hero-bg.jpg'
   */
  @Input() backgroundImage = 'bg-image.jpg';

  /**
   * Logo image in center
   * e.g. 'assets/images/brick-tales-logo.png'
   */
  @Input() logoSrc = 'logo.png';

  @Input() tagline = 'Streaming On All Platforms.';
  @Input() buttonText = 'Watch Now';
}

