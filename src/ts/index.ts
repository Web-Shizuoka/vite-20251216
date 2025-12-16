import './../scss/style.scss'; // SCSSファイルをインポート

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Hello Vite!</h1>
  <p>This is a modern web development environment using Vite, TypeScript, and Sass.</p>
  <p>Enjoy coding!</p>
`;

console.log('Vite + TypeScript + Sass environment is ready!');