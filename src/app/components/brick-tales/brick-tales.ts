import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

interface SummaryBlock {
  title: string;
  lines: string[];
}

@Component({
  selector: 'app-brick-tales',
  imports: [CommonModule, FormsModule],
  templateUrl: './brick-tales.html',
  styleUrls: ['./brick-tales.css'],
})
export class BrickTales implements AfterViewInit {
  @ViewChildren('revealEl') revealEls!: QueryList<ElementRef>;
  @ViewChildren('lineReveal') lineReveals!: QueryList<ElementRef>;

  email: string = '';

  // 🔹 All summary content now comes from TS (using your exact copy)
  summaryBlocks: SummaryBlock[] = [
    {
      title: 'The Urban History Channel',
      lines: [
        'Bricktales is your new definitive channel for urban history.',
        'We are the digital home dedicated to the stories that matter most to the urban audience.',
        'Built on the ambition of giants and the grit of the street, we are pioneering a new form of long-form storytelling where every figure leaves a mark.',
      ],
    },
    {
      title: 'Exploring the Legacy',
      lines: [
        'Our mission is clear: to curate, produce, and distribute cinematic, immersive content focused exclusively on the urban experience.',
        'We explore the lives of contemporary figures and historical icons alike—the creators, the builders, and the legends whose impact shaped the culture, for better or for worse.',
      ],
    },
    {
      title: 'Uncompromising Depth & Immersion',
      lines: [
        'The true power of Bricktales lies in the delivery.',
        'We demand uncompromising depth, truth, and quality in every frame.',
        'Our long-form narratives are designed for complete indulgence—allowing you to sit down, stream, and fully immerse yourself in the journey.',
        'Forget short takes; here, you absorb the full, calculated climb to the top and take away the lessons learned.',
      ],
    },
    {
      title: 'Join the Urban Story Universe',
      lines: [
        "Bricktales is more than just content; it's the beginning of a dedicated urban story universe.",
        "This monumental vision is backed by Hard Knock Digital's unwavering commitment to building the most dynamic and enduring narratives in media.",
        'Join our community, explore the expanding archive, and become part of the movement dedicated to documenting the legends built from the block up.',
        'This is where the next chapter of history is written.',
      ],
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    // ✅ SSR-safe: no browser APIs on server
    if (!isPlatformBrowser(this.platformId)) return;

    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: just show everything
      this.revealEls?.forEach((el) =>
        el.nativeElement.classList.add('reveal-section--visible')
      );
      this.lineReveals?.forEach((el) =>
        el.nativeElement.classList.add('line-reveal--visible')
      );
      return;
    }

    const blockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-section--visible');
            blockObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('line-reveal--visible');
            lineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.7 }
    );

    this.revealEls.forEach((el) => blockObserver.observe(el.nativeElement));
    this.lineReveals.forEach((el) => lineObserver.observe(el.nativeElement));
  }

  onSubmit(): void {
    if (!this.email) return;

    // TODO: hook this to your API / backend
    console.log('Submitted email:', this.email);

    this.email = '';
  }
}
