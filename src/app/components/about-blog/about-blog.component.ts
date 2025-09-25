import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';

@Component({
  selector: 'app-about-blog',
  imports: [RouterModule, ClarityModule],
  templateUrl: './about-blog.component.html',
  styleUrl: './about-blog.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AboutBlogComponent {

}
