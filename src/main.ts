import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Clarity Core icon registration
import '@cds/core/global.min.css';
import '@cds/core/icon/register.js';
import { ClarityIcons, homeIcon, userIcon, lineChartIcon } from '@cds/core/icon';

ClarityIcons.addIcons(
  homeIcon,
  userIcon,
  lineChartIcon
);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
