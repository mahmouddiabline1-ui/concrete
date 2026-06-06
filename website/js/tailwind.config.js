tailwind.config = {
    theme: {
        extend: {
            colors: {
                'rich-black': '#0F1112',
                'muted-gold': '#C69C6D',
                'dark-gold': '#A07C52',
                'pure-white': '#FFFFFF',
                'off-white': '#E5E5E5',
                'warm-beige': '#D9CBB5',
                'glass-dark': 'rgba(15, 17, 18, 0.75)',
                'input-bg': 'rgba(255, 255, 255, 0.03)',
            },
            fontFamily: {
                'brand': ['Cinzel', 'serif'],
                'heading': ['Amiri', 'serif'],
                'body': ['Cairo', 'sans-serif'],
            },
            letterSpacing: {
                'widest-ar': '0.05em',
            },
            transitionDuration: {
                '2000': '2000ms',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
            animation: {
                'kenburns': 'kenburns 25s ease-out infinite alternate',
            },
            keyframes: {
                kenburns: {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.15)' },
                }
            }
        }
    }
}
