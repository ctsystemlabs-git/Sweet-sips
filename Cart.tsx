@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", ui-sans-serif, system-ui, sans-serif;
  
  --color-neon-pink: #FF00A0;
  --color-neon-green: #00FF66;
  --color-neon-purple: #B200FF;
  --color-neon-blue: #00E5FF;
  
  --color-dark: #0A0A0A;
  --color-darker: #050505;
  --color-dark-card: #141414;
}

body {
  background-color: var(--color-darker);
  color: white;
  font-family: var(--font-sans);
  overflow-x: hidden;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
}

.glass {
  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.neon-border-pink {
  box-shadow: 0 0 10px rgba(255, 0, 160, 0.3), inset 0 0 10px rgba(255, 0, 160, 0.1);
  border: 1px solid rgba(255, 0, 160, 0.4);
}

.neon-border-green {
  box-shadow: 0 0 10px rgba(0, 255, 102, 0.3), inset 0 0 10px rgba(0, 255, 102, 0.1);
  border: 1px solid rgba(0, 255, 102, 0.4);
}

.neon-text-pink {
  color: var(--color-neon-pink);
  text-shadow: 0 0 10px rgba(255, 0, 160, 0.5);
}

.neon-text-green {
  color: var(--color-neon-green);
  text-shadow: 0 0 10px rgba(0, 255, 102, 0.5);
}

.neon-text-purple {
  color: var(--color-neon-purple);
  text-shadow: 0 0 10px rgba(178, 0, 255, 0.5);
}

.neon-text-blue {
  color: var(--color-neon-blue);
  text-shadow: 0 0 10px rgba(0, 229, 255, 0.5);
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--color-darker);
}
::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-neon-purple);
}
