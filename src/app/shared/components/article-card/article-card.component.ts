import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../../core/models/article.model';
import { CATEGORIES } from '../../../core/models/article.model';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './article-card.component.html',
  styleUrl: './article-card.component.css',
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: Article;
  @Input() figureLabel?: string;

  get categorySlug(): string {
    return CATEGORIES.find(c => c.key === this.article.category)?.slug ?? '';
  }

  get formattedDate(): string {
    return new Date(this.article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
}
