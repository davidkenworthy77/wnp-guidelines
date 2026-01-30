import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			sandstone: '#F4F2E4',
  			midnight: '#1A1D21',
  			'spring-blue': {
  				light: '#CDE6F7',
  				DEFAULT: '#9DBEE1',
  				dark: '#08648A'
  			},
  			amethyst: {
  				light: '#CD9BC3',
  				DEFAULT: '#AF72A0',
  				dark: '#42263F'
  			},
  			yucca: {
  				light: '#E3E5A4',
  				DEFAULT: '#C5CF42',
  				dark: '#989B37'
  			},
  			ochre: {
  				light: '#FCCEB7',
  				DEFAULT: '#E16E2B',
  				dark: '#AD5326'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			sans: [
  				'Geologica',
  				'Arial',
  				'sans-serif'
  			]
  		},
  		fontSize: {
  			hero: [
  				'3rem',
  				{
  					lineHeight: '1.1',
  					fontWeight: '100'
  				}
  			],
  			section: [
  				'1.5rem',
  				{
  					lineHeight: '1.3',
  					fontWeight: '700'
  				}
  			],
  			subheading: [
  				'1.125rem',
  				{
  					lineHeight: '1.4',
  					fontWeight: '700'
  				}
  			],
  			body: [
  				'1rem',
  				{
  					lineHeight: '1.6',
  					fontWeight: '300'
  				}
  			],
  			caption: [
  				'0.75rem',
  				{
  					lineHeight: '1.4',
  					fontWeight: '300',
  					letterSpacing: '0.1em'
  				}
  			],
  			button: [
  				'0.875rem',
  				{
  					lineHeight: '1',
  					fontWeight: '700'
  				}
  			]
  		},
  		spacing: {
  			sidebar: '280px',
  			'content-max': '900px'
  		},
  		borderRadius: {
  			card: '0.75rem',
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
