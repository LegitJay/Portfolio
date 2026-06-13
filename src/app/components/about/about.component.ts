import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  // ── ADD YOUR STATS HERE ──
  stats = [
    { value: '4+',  label: 'Years of Experience' },
    { value: '60+', label: 'Projects Completed'  },
    { value: '30+', label: 'Happy Clients'        },
  ];

  // ── REPLACE: Your skills/tools ──
  skills = ['Figma', 'Angular', 'GSAP', 'Branding', 'After Effects', 'Tailwind'];

  imageHovered = false;
}