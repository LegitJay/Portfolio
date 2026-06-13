import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface WorkItem {
  title: string;
  category: string;
  // ── ADD: at least 3 images per project (will slideshow on hover) ──
  images: string[];
  link?: string;
}

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './works.component.html',
  styleUrls: ['./works.component.scss']
})
export class WorksComponent {
  // ── REPLACE: Your actual projects ──
  works: WorkItem[] = [
    {
      title: 'Bloom Brand Identity',
      category: 'Branding',
      images: [
        'assets/images/work-1a.jpg',
        'assets/images/work-1b.jpg',
        'assets/images/work-1c.jpg',
      ],
      link: '#'
    },
    {
      title: 'TechNest Website',
      category: 'Web Design',
      images: [
        'assets/images/work-2a.jpg',
        'assets/images/work-2b.jpg',
        'assets/images/work-2c.jpg',
      ],
      link: '#'
    },
    {
      title: 'Verve Motion Reel',
      category: 'Motion',
      images: [
        'assets/images/work-3a.jpg',
        'assets/images/work-3b.jpg',
        'assets/images/work-3c.jpg',
      ],
      link: '#'
    },
    {
      title: 'Spire App UI',
      category: 'UI/UX',
      images: [
        'assets/images/work-4a.jpg',
        'assets/images/work-4b.jpg',
        'assets/images/work-4c.jpg',
      ],
      link: '#'
    },
    {
      title: 'Kombucha Label Series',
      category: 'Packaging',
      images: [
        'assets/images/work-5a.jpg',
        'assets/images/work-5b.jpg',
        'assets/images/work-5c.jpg',
      ],
      link: '#'
    },
    {
      title: 'Pulse Dashboard',
      category: 'Web App',
      images: [
        'assets/images/work-6a.jpg',
        'assets/images/work-6b.jpg',
        'assets/images/work-6c.jpg',
      ],
      link: '#'
    },
  ];

  /* Hover slideshow state per card */
  hoverIndexMap: { [i: number]: number }      = {};
  hoverIntervalMap: { [i: number]: any }       = {};

  onHoverStart(i: number) {
    this.hoverIndexMap[i] = 0;
    this.hoverIntervalMap[i] = setInterval(() => {
      this.hoverIndexMap[i] =
        (this.hoverIndexMap[i] + 1) % this.works[i].images.length;
    }, 700);
  }

  onHoverEnd(i: number) {
    clearInterval(this.hoverIntervalMap[i]);
    this.hoverIndexMap[i] = 0;
  }

  currentImg(i: number): string {
    const idx = this.hoverIndexMap[i] ?? 0;
    return this.works[i].images[idx];
  }
}