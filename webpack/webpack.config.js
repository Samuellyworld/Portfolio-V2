import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');

export default {
  context: root,
  entry: './src/index.js',
  output: {
    path: dist,
    filename: 'bundle.js',
  },
  devServer: {
    static: [
      { directory: dist, publicPath: '/' },
      { directory: path.join(root, 'src'), publicPath: '/src' },
      { directory: path.join(root, 'assets'), publicPath: '/assets' },
      { directory: path.join(root, 'fonts'), publicPath: '/fonts' },
    ],
  },
};
