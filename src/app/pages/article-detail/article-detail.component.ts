import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Article, CATEGORIES } from '../../core/models/article.model';
import { getArticleBySlug, getRelatedArticles } from '../../core/data/articles.data';
import { ArticleCardComponent } from '../../shared/components/article-card/article-card.component';

@Component({
  selector: 'app-article-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleCardComponent],
  templateUrl: './article-detail.component.html',
  styleUrl: './article-detail.component.css',
})
export class ArticleDetailComponent implements OnInit {
  article?: Article;
  related: Article[] = [];
  notFound = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const found = getArticleBySlug(slug);
      if (found) {
        this.article = found;
        this.related = getRelatedArticles(found);
        this.notFound = false;
        window.scrollTo({ top: 0 });
      } else {
        this.notFound = true;
      }
    });
  }

  get categorySlug(): string {
    return this.article ? (CATEGORIES.find(c => c.key === this.article!.category)?.slug ?? '') : '';
  }

  get formattedDate(): string {
    return this.article
      ? new Date(this.article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
      : '';
  }
}
