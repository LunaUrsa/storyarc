export default {
  // Lint & Format TypeScript/JavaScript files
  '**/*.{js,jsx,ts,tsx}': [
    'eslint --fix',
    'prettier --write',
  ],
  
  // Format everything else (CSS, JSON, Markdown)
  '**/*.{json,md,css,scss}': [
    'prettier --write',
  ],
};