import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					glow: 'hsl(var(--primary-glow))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
            fontFamily: {
              sans: ["Inter", "sans-serif"],
              arabic: ["Noto Naskh Arabic", "serif"],
              dari: ["Noto Naskh Arabic", "Amiri", "serif"],
              pashto: ["Noto Sans Arabic", "Noto Naskh Arabic", "serif"],
              kiona: ["Inter", "sans-serif"], // Fallback for kiona
            },
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				fadeIn: {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				slideUp: {
					'0%': { opacity: '0', transform: 'translateY(40px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'text-fade-in': {
					'0%': { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
					'100%': { opacity: '1', transform: 'translateY(0) scale(1)' }
				},
				'text-slide-up': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'glow-pulse': {
					'0%, 100%': { textShadow: '0 0 20px hsl(var(--primary-glow) / 0.5)' },
					'50%': { textShadow: '0 0 40px hsl(var(--primary-glow) / 0.8), 0 0 60px hsl(var(--accent) / 0.3)' }
				},
				'heartbeat-pulse': {
					'0%': { 
						transform: 'scale(1)',
						textShadow: '0 0 10px hsl(var(--primary-glow) / 0.3)'
					},
					'14%': { 
						transform: 'scale(1.1)',
						textShadow: '0 0 25px hsl(var(--primary-glow) / 0.6)'
					},
					'28%': { 
						transform: 'scale(1)',
						textShadow: '0 0 15px hsl(var(--primary-glow) / 0.4)'
					},
					'42%': { 
						transform: 'scale(1.05)',
						textShadow: '0 0 30px hsl(var(--primary-glow) / 0.7)'
					},
					'70%': { 
						transform: 'scale(1)',
						textShadow: '0 0 10px hsl(var(--primary-glow) / 0.3)'
					}
				},
				'slide-right': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' }
				},
				'slide-left': {
					'0%': { transform: 'translateX(100%)' },
					'100%': { transform: 'translateX(-100%)' }
				},
				'slide-in-right': {
					'0%': { transform: 'translateX(100%)', opacity: '0' },
					'100%': { transform: 'translateX(0)', opacity: '1' }
				},
				'slide-in-left': {
					'0%': { transform: 'translateX(-100%)', opacity: '0' },
					'100%': { transform: 'translateX(0)', opacity: '1' }
				},
				'scroll-fade-zoom-in': {
					'0%': { 
						opacity: '0', 
						transform: 'translateY(30px) scale(0.8)' 
					},
					'100%': { 
						opacity: '1', 
						transform: 'translateY(0) scale(1)' 
					}
				},
				'scroll-fade-zoom-out': {
					'0%': { 
						opacity: '0', 
						transform: 'translateY(-20px) scale(1.2)' 
					},
					'100%': { 
						opacity: '1', 
						transform: 'translateY(0) scale(1)' 
					}
				},
				'community-text-fade': {
					'0%': { 
						opacity: '0', 
						transform: 'translateY(40px) scale(0.9)' 
					},
					'100%': { 
						opacity: '1', 
						transform: 'translateY(0) scale(1)' 
					}
				},
				'community-card-rise': {
					'0%': { 
						opacity: '0', 
						transform: 'translateY(60px) scale(0.85) rotateX(15deg)' 
					},
					'100%': { 
						opacity: '1', 
						transform: 'translateY(0) scale(1) rotateX(0deg)' 
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fadeIn 0.6s ease-out',
				'slide-up': 'slideUp 0.8s ease-out',
				'float': 'float 6s ease-in-out infinite',
				'text-fade-in': 'text-fade-in 1s cubic-bezier(0.4, 0, 0.2, 1)',
				'text-slide-up': 'text-slide-up 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
				'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
				'heartbeat-pulse': 'heartbeat-pulse 2.5s ease-in-out infinite',
				'slide-right': 'slide-right 20s linear infinite',
				'slide-left': 'slide-left 20s linear infinite',
				'slide-in-right': 'slide-in-right 1.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
				'slide-in-left': 'slide-in-left 1.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
				'scroll-fade-zoom-in': 'scroll-fade-zoom-in 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
				'scroll-fade-zoom-out': 'scroll-fade-zoom-out 1.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
				'community-text-fade': 'community-text-fade 1.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
				'community-card-rise': 'community-card-rise 1.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
			},
			backgroundImage: {
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-secondary': 'var(--gradient-secondary)',
				'gradient-hero': 'var(--gradient-hero)'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
