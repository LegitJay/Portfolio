import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero-reel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-reel.component.html',
  styleUrls: ['./hero-reel.component.scss']
})
export class HeroReelComponent implements OnInit, OnDestroy {

  // ── ADD YOUR BACKGROUND/REEL IMAGES HERE ──
  // Replace the placeholder paths with your actual image paths in src/assets/images/
  reelImages = [
    { src: 'assets/images/reel-1.jpg', label: 'Brand Identity' },
    { src: 'assets/images/reel-2.jpg', label: 'Logo Design'     },
    { src: 'assets/images/reel-3.jpg', label: 'Social Media Post'    },
    { src: 'assets/images/reel-4.jpg', label: 'Video Editing'         },
  ];

  currentIndex = 0;
  private interval: any;

  ngOnInit() {
    this.interval = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.reelImages.length;
    }, 3000);
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }
}