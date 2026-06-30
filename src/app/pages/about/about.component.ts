import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  values = [
    { num: '01', title: 'We read the source', text: 'Every claim traces back to documentation, code, or a primary source. Press releases are a starting point, not an ending.' },
    { num: '02', title: 'We write for engineers', text: 'No padding, no buzzword soup. If a sentence does not earn its place, it gets cut.' },
    { num: '03', title: 'We correct in the open', text: 'When we get something wrong, the correction is visible, not quietly buried in an edit history.' },
  ];

  team = [
    { name: 'Maya Okonkwo', role: 'Senior Editor, AI', slug: 'maya-okonkwo' },
    { name: 'Daniel Reyes', role: 'Security Correspondent', slug: 'daniel-reyes' },
    { name: 'Priya Nair', role: 'Data Systems Writer', slug: 'priya-nair' },
    { name: 'Tomas Lindgren', role: 'Contributing Writer, AI', slug: 'tomas-lindgren' },
    { name: 'Amara Osei', role: 'Security Architect, Contributor', slug: 'amara-osei' },
  ];
}
