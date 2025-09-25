import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { ClarityModule } from '@clr/angular';
import { CommonModule } from "@angular/common";
import {
  ClarityIcons,
  arrowIcon,
  userIcon,
  calendarIcon,
  clockIcon,
  chatBubbleIcon,
  plusIcon,
  viewListIcon,
  exclamationTriangleIcon,
  fileIcon,
  flaskIcon,
  clusterIcon,
  bookIcon,
  cloudNetworkIcon,
  lineChartIcon,
  searchIcon,
  cursorHandGrabIcon,
  cursorHandClickIcon,
  timesIcon,
  barsIcon,
  noteIcon
} from '@cds/core/icon';

// Register all icons used throughout the application
ClarityIcons.addIcons(
  arrowIcon,
  userIcon,
  calendarIcon,
  clockIcon,
  chatBubbleIcon,
  plusIcon,
  viewListIcon,
  exclamationTriangleIcon,
  fileIcon,
  cloudNetworkIcon,
  flaskIcon,
  clusterIcon,
  bookIcon,
  lineChartIcon,
  searchIcon,
  cursorHandGrabIcon,
  cursorHandClickIcon,
  timesIcon,
  barsIcon,
  noteIcon
);


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterModule,
    ClarityModule,
    CommonModule
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Jose Alvarez Blog';
  currentYear = new Date().getFullYear();
}
