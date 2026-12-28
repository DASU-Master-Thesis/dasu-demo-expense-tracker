import { Component, input } from '@angular/core';

/** The heading of a page. Projected content, such as buttons, is shown next to it. */
@Component({
  selector: 'app-page-header',
  styleUrl: './page-header.scss',
  templateUrl: './page-header.html',
})
export class PageHeader {
  readonly heading = input.required<string>();
}
