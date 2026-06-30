import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Article, Author } from '../../core/models/article.model';
import { ARTICLES } from '../../core/data/articles.data';
import { ArticleCardComponent } from '../../shared/components/article-card/article-card.component';

@Component({
  selector: 'app-author',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleCardComponent],
  templateUrl: './author.component.html',
  styleUrl: './author.component.css',
})
export class AuthorComponent implements OnInit {
  author?: Author;
  articles: Article[] = [];
  notFound = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const match = ARTICLES.find(a => a.author.slug === slug);
      if (match) {
        this.author = match.author;
        this.articles = ARTICLES.filter(a => a.author.slug === slug);
        this.notFound = false;
        window.scrollTo({ top: 0 });
      } else {
        this.notFound = true;
      }
    });
  }
}
