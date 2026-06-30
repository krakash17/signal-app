import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Article, CATEGORIES } from '../../core/models/article.model';
import { ARTICLES } from '../../core/data/articles.data';
import { ArticleCardComponent } from '../../shared/components/article-card/article-card.component';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticleCardComponent],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent implements OnInit {
  categories = CATEGORIES;
  current = CATEGORIES[0];
  articles: Article[] = [];
  notFound = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const cat = CATEGORIES.find(c => c.slug === slug);
      if (cat) {
        this.current = cat;
        this.articles = ARTICLES.filter(a => a.category === cat.key);
        this.notFound = false;
        window.scrollTo({ top: 0 });
      } else {
        this.notFound = true;
      }
    });
  }
}
