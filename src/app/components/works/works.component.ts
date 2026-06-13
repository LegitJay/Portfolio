import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface LogoWork {
  id: number;
  name: string;
  industry: string;
  // ── ADD: single clean logo image (white/transparent bg preferred) ──
  thumb: string;
  // ── ADD: full breakdown images — logo reveal, mockups, color palette, etc ──
  gallery: string[];
  colors: string[];   // hex codes for the color palette display
  year: string;
}

export interface JerseyWork {
  id: number;
  name: string;
  sport: string;
  // ── ADD: front-facing jersey photo ──
  thumb: string;
  // ── ADD: front, back, detail shots ──
  gallery: string[];
}

export interface SocialWork {
  id: number;
  client: string;
  platform: 'Instagram' | 'Facebook' | 'TikTok';
  // ── ADD: post image (square or 9:16) ──
  thumb: string;
}

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './works.component.html',
  styleUrls: ['./works.component.scss']
})
export class WorksComponent {

  activeTab: 'logos' | 'jerseys' | 'social' = 'logos';
  selectedLogo: LogoWork | null = null;
  selectedJersey: JerseyWork | null = null;
  lightboxImg: string | null = null;
  galleryIndex = 0;

  // ── REPLACE: Your logo projects (up to 10) ──
  logos: LogoWork[] = [
    {
      id: 1,
      name: 'Dimension Point',
      industry: 'Architecture',
      thumb: 'assets/images/dimension-point/dp1.png',
      gallery: [
        'assets/images/dimension-point/dp1.png',
        'assets/images/dimension-point/dp2.png',
        'assets/images/dimension-point/dp3.png',
        'assets/images/dimension-point/dp4.png',
        'assets/images/dimension-point/dp5.jpg',
      ],
      colors: ['#2d5a35', '#6fcf7a', '#f0f4f1', '#0a0d0b'],
      year: '2024',
    },
    {
      id: 2,
      name: 'Panovello',
      industry: 'Real Estate',
      thumb: 'assets/images/panovelo/Panovello-logo.png',
      gallery: [
        'assets/images/panovelo/pano1.jpg',
        'assets/images/panovelo/pano2.jpg',
        'assets/images/panovelo/pano3.jpg',
        'assets/images/panovelo/pano4.jpg',
      ],
      colors: ['#1a1a2e', '#e94560', '#f5f5f5', '#0f3460'],
      year: '2024',
    },
    {
      id: 3,
      name: 'Pine Whisk',
      industry: 'Coffee Shop',
      thumb: 'assets/images/pine-whisk/pine1.jpg',
      gallery: [
        'assets/images/pine-whisk/pine1.jpg',
        'assets/images/pine-whisk/pine4.jpg',
        'assets/images/pine-whisk/pine3.jpg',
        'assets/images/pine-whisk/pine2.jpg',
      ],
      colors: ['#3e1f00', '#c8813a', '#f5ede3', '#1a0a00'],
      year: '2024',
    },
    {
      id: 4,
      name: 'Verve Labs',
      industry: 'Tech',
      thumb: 'assets/images/logos/verve-thumb.png',
      gallery: [
        'assets/images/logos/verve-1.jpg',
        'assets/images/logos/verve-2.jpg',
      ],
      colors: ['#0d0d0d', '#7b2fff', '#ffffff', '#3a0099'],
      year: '2023',
    },
    {
      id: 5,
      name: 'Tide & Salt',
      industry: 'Lifestyle',
      thumb: 'assets/images/logos/tide-thumb.png',
      gallery: [
        'assets/images/logos/tide-1.jpg',
        'assets/images/logos/tide-2.jpg',
        'assets/images/logos/tide-3.jpg',
      ],
      colors: ['#0a2342', '#1e6091', '#a8dadc', '#f1faee'],
      year: '2023',
    },
    {
      id: 6,
      name: 'Pulse Gym',
      industry: 'Fitness',
      thumb: 'assets/images/logos/pulse-thumb.png',
      gallery: [
        'assets/images/logos/pulse-1.jpg',
        'assets/images/logos/pulse-2.jpg',
      ],
      colors: ['#111111', '#ff3c00', '#ffffff', '#ff7a50'],
      year: '2023',
    },
    // ── ADD more logos here following the same structure ──
  ];

  // ── REPLACE: Your jersey design projects ──
  jerseys: JerseyWork[] = [
    {
      id: 1,
      name: 'IC2',
      sport: 'ESports',
      thumb: 'assets/images/jersey-design/jersey1.jpg',
      gallery: [
        'assets/images/jerseys/kings-1.jpg',
        'assets/images/jerseys/kings-2.jpg',
        'assets/images/jerseys/kings-3.jpg',
      ],
    },
    {
      id: 2,
      name: 'FC Norte',
      sport: 'Football',
      thumb: 'assets/images/jerseys/norte-thumb.jpg',
      gallery: [
        'assets/images/jerseys/norte-1.jpg',
        'assets/images/jerseys/norte-2.jpg',
      ],
    },
    {
      id: 3,
      name: 'Storm Esports',
      sport: 'Esports',
      thumb: 'assets/images/jerseys/storm-thumb.jpg',
      gallery: [
        'assets/images/jerseys/storm-1.jpg',
        'assets/images/jerseys/storm-2.jpg',
        'assets/images/jerseys/storm-3.jpg',
      ],
    },
    // ── ADD more jerseys here ──
  ];

  // ── REPLACE: Your social media post designs ──
  socialPosts: SocialWork[] = [
    { id: 1,  client: 'Bloom Co.',    platform: 'Instagram', thumb: 'assets/images/social/social-1.jpg' },
    { id: 2,  client: 'Apex Studio',  platform: 'Facebook',  thumb: 'assets/images/social/social-2.jpg' },
    { id: 3,  client: 'Kaya Coffee',  platform: 'Instagram', thumb: 'assets/images/social/social-3.jpg' },
    { id: 4,  client: 'Pulse Gym',    platform: 'TikTok',    thumb: 'assets/images/social/social-4.jpg' },
    { id: 5,  client: 'Tide & Salt',  platform: 'Instagram', thumb: 'assets/images/social/social-5.jpg' },
    { id: 6,  client: 'Verve Labs',   platform: 'Facebook',  thumb: 'assets/images/social/social-6.jpg' },
    { id: 7,  client: 'Bloom Co.',    platform: 'Instagram', thumb: 'assets/images/social/social-7.jpg' },
    { id: 8,  client: 'Pulse Gym',    platform: 'Instagram', thumb: 'assets/images/social/social-8.jpg' },
    { id: 9,  client: 'FC Norte',     platform: 'Facebook',  thumb: 'assets/images/social/social-9.jpg' },
    // ── ADD more social posts here ──
  ];

  setTab(tab: 'logos' | 'jerseys' | 'social') {
    this.activeTab = tab;
    this.selectedLogo = null;
    this.selectedJersey = null;
  }

  openLogo(logo: LogoWork) {
    this.selectedLogo = logo;
    this.galleryIndex = 0;
    document.body.style.overflow = 'hidden';
  }

  closeLogo() {
    this.selectedLogo = null;
    document.body.style.overflow = '';
  }

  openJersey(jersey: JerseyWork) {
    this.selectedJersey = jersey;
    this.galleryIndex = 0;
    document.body.style.overflow = 'hidden';
  }

  closeJersey() {
    this.selectedJersey = null;
    document.body.style.overflow = '';
  }

  setGalleryIndex(i: number) {
    this.galleryIndex = i;
  }

  nextGallery(total: number) {
    this.galleryIndex = (this.galleryIndex + 1) % total;
  }

  prevGallery(total: number) {
    this.galleryIndex = (this.galleryIndex - 1 + total) % total;
  }

  openLightbox(img: string) {
    this.lightboxImg = img;
  }

  closeLightbox() {
    this.lightboxImg = null;
  }

  platformColor(p: string): string {
    if (p === 'Instagram') return '#e1306c';
    if (p === 'Facebook')  return '#1877f2';
    if (p === 'TikTok')    return '#69c9d0';
    return '#fff';
  }
}