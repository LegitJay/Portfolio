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
      title: 'Dimension Point',
      category: 'Logo Design',
      images: [
        'assets/images/dimension-point/dp1.png',
        'assets/images/dimension-point/dp3.png',
        'assets/images/dimension-point/dp4.png',
        'assets/images/dimension-point/dp5.jpg',
        'assets/images/dimension-point/dp2.png',
      ],
      link: '#'
    },
    {
      title: 'MDRRMO Pilar Surigao Del Norte',
      category: 'Logo Design',
      images: [
        'assets/images/mdrrmo-sdn/MDDRRMO-02.jpg',
        'assets/images/mdrrmo-sdn/MDDRRMO-03.jpg',
        'assets/images/mdrrmo-sdn/MDDRRMO-04.jpg',
        'assets/images/mdrrmo-sdn/MDDRRMO-05.jpg',
        'assets/images/mdrrmo-sdn/MDDRRMO-06.jpg',
        'assets/images/mdrrmo-sdn/MDDRRMO-07.jpg',
      ],
      link: '#'
    },
    {
      title: 'Jersey Designs',
      category: 'Jersey Design',
      images: [
        'assets/images/jersey-design/jersey1.jpg',
        'assets/images/jersey-design/jersey2.jpg',
        'assets/images/jersey-design/jersey3.jpg',
        'assets/images/jersey-design/jersey4.jpg',
      ],
      link: '#'
    },
    {
      title: 'Panovelo',
      category: 'Logo Design',
      images: [
        'assets/images/panovelo/pano1.jpg',
        'assets/images/panovelo/pano2.jpg',
        'assets/images/panovelo/pano3.jpg',
        'assets/images/panovelo/pano4.jpg',
      ],
      link: '#'
    },
    {
      title: 'Pine Whisk',
      category: 'Logo Design',
      images: [
        'assets/images/pine-whisk/pine1.jpg',
        'assets/images/pine-whisk/pine2.jpg',
        'assets/images/pine-whisk/pine3.jpg',
        'assets/images/pine-whisk/pine4.jpg',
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