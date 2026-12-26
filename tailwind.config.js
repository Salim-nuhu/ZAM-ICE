/** @type {import('tailwindcss').Config} */

// This file is the single place where ZAM's visual language is defined.
// Every component then uses friendly class names (bg-zam-navy, font-display)
// instead of hard-coded hex codes. Change a colour here once and the whole
// site follows - that is the main reason we use a design token file.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        zam: {
          navy: '#0A3D7A', // deep blue  - headings, header/footer, primary buttons
          aqua: '#16B6D9', // aqua       - accents, links, focus rings, waves
          ice: '#EEF8FC', // pale ice    - section backgrounds, card borders
          ink: '#14213D', // dark text   - body copy
          muted: '#5B6B8C', // secondary text (ratio 5.2:1 on white - passes AA)
          green: '#2E9E6B', // community content only, used sparingly
          red: '#E1252B', // taken from the red "ZAM ICE" wordmark in the logo
        },
      },
      fontFamily: {
        // Poppins for headings, Inter for everything else.
        // font-sans is Tailwind's default body font; font-display is ours for headings.
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Rounded cards, per the brief.
        card: '1.25rem',
        '4xl': '2rem',
      },
      boxShadow: {
        // Soft, blue-tinted shadows feel lighter than Tailwind's default black ones.
        soft: '0 10px 30px -12px rgba(10, 61, 122, 0.16)',
        lift: '0 20px 45px -20px rgba(10, 61, 122, 0.28)',
      },
      maxWidth: {
        prose: '68ch', // comfortable reading width for long paragraphs
      },
    },
  },
  plugins: [],
}
