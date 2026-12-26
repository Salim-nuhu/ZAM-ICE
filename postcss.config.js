// PostCSS runs over our CSS before the browser sees it.
// tailwindcss turns our @tailwind directives into real utility classes;
// autoprefixer adds vendor prefixes (-webkit-, etc.) for older mobile browsers.
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
