import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Article } from '../../core/models/article.model';
import { ARTICLES } from '../../core/data/articles.data';
import { ArticleCardComponent } from '../../shared/components/article-card/article-card.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleCardComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent implements OnInit {
  query = '';
  results: Article[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.query = params.get('q') ?? '';
      window.scrollTo({ top: 0 });
      this.runSearch();
    });
  }

  runSearch() {
    const q = this.query.trim().toLowerCase();
    if (!q) {
      this.results = [];
      return;
    }
    this.results = ARTICLES.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.dek.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.author.name.toLowerCase().includes(q)
    );
  }
}
