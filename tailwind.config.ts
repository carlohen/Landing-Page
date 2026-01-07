import { Container } from 'postcss'
import type { Config } from 'tailwindcss'

export default {
	darkMode: ['class'],
	content: [
		'./src/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1200px",
			},
		},
		extend: {
			colors: {
				white: '#FFFFFF',
				blue: {
					100: '#7EA4D7',
					200: '#2C85FC',
					300: '#2266C1',
					400: '#0D284C',
				},
				cyan: {
					100: '#2DEBFC',
					200: '#187D86',
					300: '#0E474C',
				},
				gray: {
					100: '#E9EAEC',
					200: '#D3D5D9',
					300: '#93979E',
					400: '#20242C',
					500: '#16181D',
					600: '#14161A',
					700: '#101216',
					800: '#0B0C0F',

				},

			},
			borderRadius: {
				lg: '0.5rem',
				md: '0.5rem - 2px',
				sm: '0.125rem - 4px',
			},
			fontFamily: {
				sans: ['PT Sans Caption', 'sans-serif'],
				inter: ['Inter', 'sans-serif'],
			},
			fontSize: {
				'heading-hg': ['40px', { lineHeight: '120%', fontWeight: '700' }],
				'heading-lg': ['32px', { lineHeight: '120%', fontWeight: '700' }],
				'heading-md': ['24px', { lineHeight: '120%', fontWeight: '700' }],
				'heading-sm': ['20px', { lineHeight: '120%', fontWeight: '700' }],
				'heading-xs': ['16px', { lineHeight: '120%', fontWeight: '700' }],

				'body-md': '1rem',
				'body-sm': '0.875rem',
				'body-xs': '0.75rem',


				'action-md': ['16px', { lineHeight: 'normal', fontWeight: '600' }],
				'action-sm': ['14px', { lineHeight: 'normal', fontWeight: '600' }],
			}

		}
	},
	plugins: [require("tailwindcss-animate")],
}

