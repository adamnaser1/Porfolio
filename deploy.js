#!/usr/bin/env node
import ghpages from 'gh-pages';
import path from 'path';
import os from 'os';

const cacheDir = path.join(os.tmpdir(), 'gh-pages-cache');

ghpages.publish('dist', {
  repo: 'https://github.com/adamnaser1/Porfolio.git',
  dotfiles: true,
  cacheDir: cacheDir
}, (err) => {
  if (err) {
    console.error('Deployment failed:', err);
    process.exit(1);
  }
  console.log('Deployment successful!');
  process.exit(0);
});
