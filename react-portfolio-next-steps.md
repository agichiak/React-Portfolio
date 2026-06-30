# Leveling Up Your React Portfolio

You've got the basics down — components, props, mapping, and state. This guide tackles the five next steps in order. Each one builds on something you already know, with a new concept layered in.

---

## 1. Add a Skills Section (Reinforcing `.map()`)

You already know this pattern from `Projects.jsx`. The goal here isn't new syntax — it's proving to yourself you can do it again without help, then we'll add one small twist: a **progress bar** driven by a number in your data.

Create `src/Skills.jsx`:

```jsx
const skillList = [
  { name: 'HTML', level: 90 },
  { name: 'CSS', level: 85 },
  { name: 'JavaScript', level: 65 },
  { name: 'React', level: 50 },
];

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <div className="skills-list">
        {skillList.map((skill, index) => (
          <div className="skill" key={index}>
            <div className="skill-label">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div
                className="skill-fill"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
```

One new thing here: `style={{ width: `${skill.level}%` }}`. In JSX, inline styles are written as a JavaScript **object**, so you need double curly braces — the outer `{}` says "JavaScript expression here," and the inner `{}` is the actual style object. Property names use camelCase (`backgroundColor`, not `background-color`).

Add the matching CSS to `App.css`:

```css
.skills {
  padding: 3rem 0;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 500px;
}

.skill-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.4rem;
  font-size: 0.95rem;
}

.skill-bar {
  background: #e0e0e0;
  border-radius: 8px;
  height: 10px;
  overflow: hidden;
}

.skill-fill {
  background: #1a1a1a;
  height: 100%;
  border-radius: 8px;
  transition: width 0.6s ease;
}
```

Import and add it to `App.jsx`, between Projects and Contact:

```jsx
import Skills from './Skills';

// inside the JSX:
<Hero />
<Projects />
<Skills />
<Contact />
```

Save and check the browser — you should see animated bars (the `transition` in CSS makes them fill smoothly on load).

---

## 2. Add a Dark Mode Toggle (State, But at the Top Level)

You used `useState` for a string before (the name/email inputs). This time you'll use it for a **boolean**, and — importantly — the state needs to live in `App.jsx`, not in a child component, because it affects the *whole page*, not just one section.

This introduces an important React idea: **state should live in the closest common parent of everything that needs it.**

In `App.jsx`:

```jsx
import { useState } from 'react';
import './App.css';
import Hero from './Hero';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
      <Hero />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
```

What's happening:
- `darkMode ? 'app dark' : 'app'` — when `darkMode` is true, the wrapper div gets an extra `dark` class, which we'll style below.
- `onClick={() => setDarkMode(!darkMode)}` — flips the boolean every time you click. `!darkMode` just means "the opposite of whatever it currently is."

Add this to `App.css` — note how it overrides colors only when `.dark` is present on a parent:

```css
.theme-toggle {
  display: block;
  margin: 0 auto 1.5rem auto;
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  border-radius: 20px;
  background: white;
  cursor: pointer;
  font-size: 0.9rem;
}

.app.dark {
  background: #121212;
  color: #f0f0f0;
}

.app.dark .hero p {
  color: #bbb;
}

.app.dark .project-card {
  background: #1e1e1e;
  border-color: #333;
}

.app.dark .skill-bar {
  background: #333;
}

.app.dark .skill-fill {
  background: #f0f0f0;
}

.app.dark .contact input {
  background: #1e1e1e;
  border-color: #444;
  color: white;
}

.app.dark .btn-primary,
.app.dark .contact button {
  background: #f0f0f0;
  color: #121212;
}

.app.dark .theme-toggle {
  background: #1e1e1e;
  border-color: #444;
  color: white;
}
```

Also wrap `body` styling so the page background changes too — but since `body` is outside React's control by default, the simplest fix is to make `.app` cover the full viewport:

```css
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  min-height: 100vh;
  transition: background 0.3s ease, color 0.3s ease;
}
```

Click the toggle button — your whole site should smoothly switch themes.

---

## 3. Move Project Data into Its Own File

Right now your `projectList` array lives inside `Projects.jsx`. As your site grows, it's cleaner to separate **data** from **components that display data**. This also previews a pattern used in real-world apps, where data often comes from an API instead of being hardcoded.

Create `src/data.js`:

```js
export const projectList = [
  {
    title: 'Nothing 5 Landing Page',
    description: 'A dark-themed smartphone product page built with HTML and CSS for my coding students.',
    link: '#'
  },
  {
    title: 'MCQ Quiz App',
    description: 'An interactive quiz tool for testing HTML/CSS knowledge, built for classroom use.',
    link: '#'
  },
  {
    title: 'This Portfolio',
    description: 'The very site you are looking at right now — my first React project.',
    link: '#'
  }
];

export const skillList = [
  { name: 'HTML', level: 90 },
  { name: 'CSS', level: 85 },
  { name: 'JavaScript', level: 65 },
  { name: 'React', level: 50 },
];
```

Note the `export` keyword before each constant — that's what makes them available to other files.

Now update `Projects.jsx` to import instead of defining the array locally:

```jsx
import ProjectCard from './ProjectCard';
import { projectList } from './data';

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
```

And update `Skills.jsx` the same way — delete the local `skillList` array and replace it with:

```jsx
import { skillList } from './data';
```

Nothing on the page should visually change. That's the point — you've reorganized the code without altering behavior, which is exactly what "clean code" practice looks like.

---

## 4. Add Scroll Animations with Framer Motion

Framer Motion is a popular animation library that integrates directly with React components. Install it first:

```
npm install framer-motion
```

The core idea: Framer Motion gives you a `motion` version of any HTML tag (`motion.div`, `motion.section`, etc.) that can animate `initial` → `animate` states, including triggering when the element scrolls into view.

Update `ProjectCard.jsx` to animate each card in as it enters the viewport:

```jsx
import { motion } from 'framer-motion';

function ProjectCard({ title, description, link }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noreferrer">View Project →</a>
    </motion.div>
  );
}

export default ProjectCard;
```

Breaking this down:
- `initial={{ opacity: 0, y: 30 }}` — before the animation runs, the card is invisible and shifted 30px down.
- `whileInView={{ opacity: 1, y: 0 }}` — once the element scrolls into the viewport, animate to fully visible and in its normal position.
- `viewport={{ once: true }}` — only animate the first time it enters view, not every time you scroll past it.
- `transition={{ duration: 0.5 }}` — the animation takes half a second.

Try the same pattern on your Hero text. In `Hero.jsx`:

```jsx
import { motion } from 'framer-motion';

function Hero() {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1>Hi, I'm Alvin 👋</h1>
      <p>I'm a coding instructor who builds clean, beginner-friendly web projects.</p>
      <a href="#projects" className="btn-primary">See My Work</a>
    </motion.section>
  );
}

export default Hero;
```

Notice this one uses `animate` instead of `whileInView` — that's because the Hero is visible immediately on page load, so it should animate in right away rather than waiting for a scroll trigger.

Save and scroll through your page — you should see the cards fade and slide into place as they enter the screen, and the hero fade in on load.

---

## 5. Deploy for Free with Vercel

Vercel is built by the creators of Next.js but works perfectly for any Vite + React project, and deployment takes about two minutes once your code is on GitHub.

**Step 1 — Push your code to GitHub**

If you haven't already, initialize git and push your project:

```
git init
git add .
git commit -m "Initial portfolio commit"
```

Create a new repository on GitHub (via the GitHub website), then:

```
git remote add origin https://github.com/your-username/my-portfolio.git
git branch -M main
git push -u origin main
```

**Step 2 — Connect to Vercel**

1. Go to [vercel.com](https://vercel.com) and sign up using your GitHub account.
2. Click **Add New → Project**.
3. Select your `my-portfolio` repository from the list.
4. Vercel auto-detects it's a Vite project — leave the build settings as default (`npm run build`, output directory `dist`).
5. Click **Deploy**.

After about 30–60 seconds, you'll get a live URL like `my-portfolio.vercel.app` — your site is now publicly online.

**One important detail:** any time you push new changes to your `main` branch on GitHub, Vercel automatically rebuilds and redeploys your site. You never need to manually re-upload anything.

---

## Recap: What Each Step Taught You

| Step | New concept |
|---|---|
| Skills section | Reinforcing `.map()`, inline style objects in JSX |
| Dark mode | Lifting state up to a shared parent component |
| `data.js` | Separating data from display logic, ES module exports |
| Framer Motion | Declarative animation props, scroll-triggered effects |
| Deployment | Git workflow, continuous deployment via GitHub + Vercel |

---

## Where to Go From Here

Once all five are working, a few directions you could take this further:
- Add a real contact form backend (e.g. Formspree or EmailJS) so the Contact form actually sends you an email.
- Add routing with `react-router-dom` if you want separate pages instead of one scrolling page.
- Pull project data from a CMS or JSON file hosted elsewhere instead of a local `data.js`.

Work through these in order — each one assumes the previous step is done. Let me know which one you hit first, or if an error comes up anywhere.
