import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.scss']
})
export class ReviewsComponent {
  // ── REPLACE: Add your real client reviews here ──
  reviews = [
    {
      name: 'Maria Santos',
      role: 'Founder, BloomBrand PH',
      rating: 5,
      text: 'Absolutely exceeded expectations. The brand identity felt fresh, intentional, and uniquely ours. Will definitely work together again.',
      // ── ADD: client avatar image path ──
      avatar: 'assets/images/client-1.jpg',
    },
    {
      name: 'James Cruz',
      role: 'CEO, TechNest Solutions',
      rating: 5,
      text: 'Fast, communicative, and seriously talented. Our website went from forgettable to something our team is genuinely proud of.',
      avatar: 'assets/images/client-2.jpg',
    },
    {
      name: 'Ana Reyes',
      role: 'Creative Director, Verve Studio',
      rating: 5,
      text: 'Rare to find someone who bridges design and development this cleanly. The final product was pixel-perfect and delivered early.',
      avatar: 'assets/images/client-3.jpg',
    },
    {
      name: 'Paolo Mendez',
      role: 'Product Lead, Spire App',
      rating: 4,
      text: 'Thoughtful design decisions, clean code, and a smooth collaboration throughout. Highly recommended for any digital project.',
      avatar: 'assets/images/client-4.jpg',
    },
  ];

  getStars(count: number): number[] {
    return Array(count).fill(0);
  }
}