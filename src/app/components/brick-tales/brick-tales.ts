import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Inject,
  NgZone,
  OnInit,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';

// ✅ Vimeo Player
import Player from '@vimeo/player';

interface SummaryBlock {
  title: string;
  lines: string[];
}

@Component({
  selector: 'app-brick-tales',
  imports: [CommonModule, FormsModule, ],
  standalone: true,
  templateUrl: './brick-tales.html',
  styleUrls: ['./brick-tales.css'],
})
export class BrickTales implements AfterViewInit, OnInit {
  @ViewChildren('revealEl') revealEls!: QueryList<ElementRef>;
  @ViewChildren('lineReveal') lineReveals!: QueryList<ElementRef>;

  isMuted = true;
  private isBrowser: boolean;
  private vimeoPlayer: Player | null = null;

  email = '';
  loading = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private meta: Meta,
    private title: Title,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ------------------- SEO -------------------
  ngOnInit(): void {
    this.title.setTitle('Bricktales – The Urban History Channel');
    this.meta.updateTag({
      name: 'description',
      content:
        'Bricktales is your new definitive channel for urban history. Immersive long-form storytelling and cultural legends built from the block up.',
    });
  }

  // ------------------- SUMMARY DATA -------------------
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

  // ------------------- REVEAL ANIMATIONS + VIMEO INIT -------------------
  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    if (typeof IntersectionObserver === 'undefined') {
      this.revealEls?.forEach((el) =>
        el.nativeElement.classList.add('reveal-section--visible')
      );
      this.lineReveals?.forEach((el) =>
        el.nativeElement.classList.add('line-reveal--visible')
      );
    } else {
      const blockObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add(
                'reveal-section--visible'
              );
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
              (entry.target as HTMLElement).classList.add(
                'line-reveal--visible'
              );
              lineObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.7 }
      );

      this.revealEls.forEach((el) => {
        const native = el.nativeElement as HTMLElement;
        const rect = native.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;

        if (inView) {
          native.classList.add('reveal-section--visible');
        }

        blockObserver.observe(native);
      });

      this.lineReveals.forEach((el) => {
        const native = el.nativeElement as HTMLElement;
        const rect = native.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;

        if (inView) {
          native.classList.add('line-reveal--visible');
        }

        lineObserver.observe(native);
      });
    }

    this.cdr.detectChanges();

    // ✅ Vimeo player init
    this.initVimeoPlayer();
  }

  private initVimeoPlayer(): void {
    if (!this.isBrowser) return;

    const iframe = document.getElementById(
      'brickTalesVimeoPlayer'
    ) as HTMLIFrameElement | null;

    if (!iframe) return;

    this.zone.runOutsideAngular(() => {
      this.vimeoPlayer = new Player(iframe);

      // Ensure it starts muted
      this.vimeoPlayer.setVolume(0).catch(() => {});
      this.isMuted = true;
    });
  }

  // ------------------- MUTE TOGGLE (VIMEO) -------------------
  toggleMute(): void {
    if (!this.vimeoPlayer) return;

    this.zone.run(() => {
      if (this.isMuted) {
        this.vimeoPlayer!.setVolume(1).then(() => {
          this.isMuted = false;
          this.cdr.markForCheck();
        });
      } else {
        this.vimeoPlayer!.setVolume(0).then(() => {
          this.isMuted = true;
          this.cdr.markForCheck();
        });
      }
    });
  }

onEmailSubmit(event: Event): void {
  if (!this.isBrowser) return;

  // Show fullscreen loader immediately
  this.loading = true;
  this.cdr.detectChanges();

  // Let Sendinblue submit normally in background
  // Redirect user after short delay
  setTimeout(() => {
    this.zone.run(() => {
      // this.router.navigateByUrl('/watch-bricktales');
    });
  }, 800); // small delay so submit is fired
}
 onSubmitWithDelay(): void {
    setTimeout(() => {
      this.router.navigate(['/watch-bricktales']); // yahan apna route likhein
    }, 500);
  }
}
