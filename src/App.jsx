// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started!!</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

import { Sun, Moon, ArrowUpRight, Mail } from 'lucide-react';
import { ThemeProvider } from './theme/ThemeContext';
import { useTheme } from './theme/useTheme';
import { profile, skills, projects } from './data/portfolioData';


const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
function Portfolio() {
  const { themeKey, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header
        className="sticky top-0 z-10 backdrop-blur-md"
        style={{
          borderBottom: '1px solid var(--border)',
          backgroundColor: 'color-mix(in srgb, var(--bg) 85%, transparent)',
        }}
      >
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="font-mono text-sm font-semibold tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            {profile.brand}<span style={{ color: 'var(--accent)' }}>.com</span>
          </a>

          <div className="flex items-center gap-6">
            <nav className="hidden sm:flex items-center gap-6 text-sm" style={{ color: 'var(--textMuted)' }}>
              <a href="#projects" className="hover:opacity-80">Projects</a>
              <a href="#skills" className="hover:opacity-80">Skills</a>
              <a href="#contact" className="hover:opacity-80">Contact</a>
            </nav>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
            >
              {themeKey === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-4xl w-full mx-auto px-6 py-16 space-y-24">
        {/* Hero */}
        <section className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            {profile.location}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Hi, I’m {profile.name}.
            <span className="block mt-2" style={{ color: 'var(--textMuted)' }}>
              {profile.role}
            </span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed" style={{ color: 'var(--textMuted)' }}>
            {profile.tagline}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-lg text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)', color: '#ffffff' }}
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg text-sm font-medium card-surface"
              style={{ color: 'var(--text)' }}
            >
              Get in Touch
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Selected Projects</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                className="card-surface p-6 flex flex-col justify-between gap-4 no-underline"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-base" style={{ color: 'var(--text)' }}>
                      {project.title}
                    </h3>
                    <ArrowUpRight size={16} style={{ color: 'var(--textMuted)' }} />
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--textMuted)' }}>
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded-md"
                      style={{
                        backgroundColor: 'var(--surfaceHover)',
                        color: 'var(--textMuted)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Skills & Stack</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {skills.map((category) => (
              <div key={category.group} className="card-surface p-5 space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  {category.group}
                </h3>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--textMuted)' }}>
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="card-surface p-8 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Let’s connect</h2>
          <p className="text-sm max-w-xl" style={{ color: 'var(--textMuted)' }}>
            Open to discussing frontend architecture, React Native TV apps, product development, or interesting collaborations.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-sm hover:opacity-80" style={{ color: 'var(--accent)' }}>
              <Mail size={16} /> {profile.email}
            </a>
           <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:opacity-80" style={{ color: 'var(--textMuted)' }}>
  <GithubIcon size={16} /> GitHub
</a>
<a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:opacity-80" style={{ color: 'var(--textMuted)' }}>
  <LinkedinIcon size={16} /> LinkedIn
</a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-xs font-mono" style={{ color: 'var(--textMuted)', borderTop: '1px solid var(--border)' }}>
        © {new Date().getFullYear()} {profile.name} · {profile.brand}.com
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
}