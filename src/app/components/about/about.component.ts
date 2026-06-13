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
    { value: '1+',  label: 'Year of Experience' },
    { value: '50+', label: 'Projects Completed'  },
    { value: '30+', label: 'Happy Clients'        },
  ];

  // ── REPLACE: Your skills/tools ──
  skills = ['Photoshop', 'Illustrator', 'Figma', 'Canva', 'Capcut'];

  imageHovered = false;
}