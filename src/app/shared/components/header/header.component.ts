import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CATEGORIES } from '../../../core/models/article.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  categories = CATEGORIES;
  searchOpen = signal(false);
  searchQuery = signal('');

  constructor(private router: Router) {}

  toggleSearch() {
    this.searchOpen.update(v => !v);
    if (this.searchOpen()) {
      setTimeout(() => document.getElementById('global-search-input')?.focus(), 50);
    }
  }

  closeSearch() {
    this.searchOpen.set(false);
    this.searchQuery.set('');
  }

  submitSearch() {
    const q = this.searchQuery().trim();
    if (!q) return;
    this.router.navigate(['/search'], { queryParams: { q } });
    this.closeSearch();
  }

  onEscape() {
    this.closeSearch();
  }
}
