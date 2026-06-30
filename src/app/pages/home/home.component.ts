import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArticleCardComponent } from '../../shared/components/article-card/article-card.component';
import { ARTICLES } from '../../core/data/articles.data';
import { CATEGORIES } from '../../core/models/article.model';
import { Article } from '../../core/models/article.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  categories = CATEGORIES;

  heroStory: Article = ARTICLES[0];
  sideStories: Article[] = ARTICLES.slice(1, 4);
  latest: Article[] = ARTICLES.slice(4, 10);

  formatDate(d: string): string {
    return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }

  categorySlugFor(key: string): string {
    return CATEGORIES.find(c => c.key === key)?.slug ?? '';
  }
}
