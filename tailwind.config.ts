import type { Config } from 'tailwindcss';

// Design tokens for the 2027 refresh. Layout, type scale, spacing and shadows
// are unchanged from the original handoff; the palette is David Shavzin's
// brand navy and green (deck slide 4) in place of mint and slate.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#115E30', // primary green — buttons, links, icons, eyebrows, emphasis band
          dark: '#0C4623', // green hover
          tint: '#EFF5F0', // soft green — section backgrounds, icon circles
          light: '#A9DDB9', // green on dark — hero eyebrow, quote attribution
        },
        navy: {
          DEFAULT: '#1C2B52', // primary blue — top bar, footer, pathway card, emphasis
          dark: '#131E3B', // deeper navy — top bar, hero overlay base
          tint: '#EFF2F8', // soft blue — alternating section backgrounds
          light: '#C9D3EA', // navy-tinted text on dark
        },
        ink: '#1C2B52', // headings, nav text (brand navy)
        body: '#566070', // body copy (6.4:1 on white)
        muted: '#5F697C', // uppercase stat/field labels (4.9:1 on soft blue)
        line: {
          DEFAULT: '#E3E8F0', // card borders
          input: '#CFD6E2', // input borders
        },
        footer: {
          text: '#B4BFD9',
          fine: '#9BA8C7',
        },
        error: '#B42318',
        success: {
          DEFAULT: '#115E30',
          border: '#B7D9C3',
        },
      },
      fontFamily: {
        sans: ['var(--font-open-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(36px, 5.6vw, 62px)', { lineHeight: '1.07', letterSpacing: '-0.01em', fontWeight: '700' }],
        h2: ['clamp(28px, 3.6vw, 40px)', { lineHeight: '1.18', fontWeight: '700' }],
        quote: ['clamp(19px, 2.1vw, 23px)', { lineHeight: '1.55' }],
      },
      boxShadow: {
        card: '0 22px 46px rgba(28, 43, 82, 0.12)',
        header: '0 6px 22px rgba(19, 30, 59, 0.10)',
        badge: '0 18px 40px rgba(19, 30, 59, 0.28)',
        form: '0 20px 50px rgba(28, 43, 82, 0.07)',
        menu: '0 18px 40px rgba(19, 30, 59, 0.16)',
      },
      maxWidth: {
        shell: '1240px', // content and header max-width (1180px before the refresh; widened so the six-item navigation fits)
      },
      screens: {
        desk: '981px', // content layouts switch to their desktop form
        nav: '1240px', // full navigation replaces the hamburger
      },
    },
  },
  plugins: [],
};

export default config;
