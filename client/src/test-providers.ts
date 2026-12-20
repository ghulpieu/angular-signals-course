// src/test-providers.ts
// Used for Angular DI tokens
//
import { PRECONNECT_CHECK_BLOCKLIST } from '@angular/common';
import { EnvironmentProviders, Provider } from '@angular/core';

const testProviders: (Provider | EnvironmentProviders)[] = [
  {
    provide: PRECONNECT_CHECK_BLOCKLIST,
    // Pass a single origin string or an array of origins to silence NgOptimizedImage warnings
    useValue: [
      'https://d3vigmphadbn9b.cloudfront.net',
      'https://angular-university.s3-us-west-1.amazonaws.com',
      'https://s3-us-west-1.amazonaws.com',
      'https://angular-academy.s3.amazonaws.com',
    ],
  },
];

export default testProviders;
