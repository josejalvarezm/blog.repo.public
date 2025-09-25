// Custom Karma config to force headless and single-run mode for CI and local testing
module.exports = function (config) {
  config.set({
    browsers: ['ChromeHeadlessNoSandbox'],
    singleRun: true,
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: [
          '--no-sandbox',
          '--disable-dev-shm-usage',
          '--disable-extensions',
          '--disable-web-security',
          '--disable-features=VizDisplayCompositor'
        ]
      }
    },
    reporters: ['progress'],
    logLevel: config.LOG_ERROR,
    autoWatch: false
    // Angular CLI will merge its own settings
  });
};
