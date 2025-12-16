import { defineConfig } from 'vite';
// autoprefixerをインポート
import autoprefixer from 'autoprefixer';

// https://vitejs.dev/config/
export default defineConfig({
  // cssプロパティを追加
  css: {
    // postcssプロパティを追加
    postcss: {
      // pluginsプロパティにautoprefixerを設定
      plugins: [
        autoprefixer,
      ],
    },
  },
});