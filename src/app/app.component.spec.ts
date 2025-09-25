import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('should create the app', () => {
    const appComponent = new AppComponent();
    expect(appComponent).toBeTruthy();
  });

  it(`should have the 'Jose Alvarez Blog' title`, () => {
    const appComponent = new AppComponent();
    expect(appComponent.title).toEqual('Jose Alvarez Blog');
  });

  it('should have current year', () => {
    const appComponent = new AppComponent();
    expect(appComponent.currentYear).toEqual(new Date().getFullYear());
  });
});
