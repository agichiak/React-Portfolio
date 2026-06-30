# Building Your First React Portfolio — A Step-by-Step Guide

This guide walks you through building a simple one-page portfolio site (Hero, Projects, Contact) using React. Each step explains *why* you're doing it, not just *what* to type — that's the difference between copying code and learning React.

By the end you'll understand: components, JSX, props, mapping over arrays, and basic state with forms.

---

## Step 0: What You Should Already Have

You should already have a Vite + React project running. If `npm run dev` shows the default spinning-logo Vite page at `http://localhost:5173`, you're ready.

Your folder structure looks like this:

```
my-portfolio/
├── node_modules/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

The two files you'll touch most are `src/App.jsx` (your code) and `src/App.css` (your styles).

---

## Step 1: Understand What a Component Is

In plain HTML, you write one big file. In React, you build your page out of small reusable pieces called **components**. A component is just a JavaScript function that returns some markup (called JSX — it looks like HTML, but it's JavaScript under the hood).

Here's the simplest possible component:

```jsx
function Greeting() {
  return <h1>Hello, I'm building a portfolio!</h1>;
}
```

Two rules to remember:
- A component name **must start with a capital letter** (`Greeting`, not `greeting`) — this is how React tells your custom components apart from regular HTML tags like `<div>`.
- A component must **return exactly one parent element** (you can nest as much as you want inside it).

---

## Step 2: Clear Out the Starter Code

Open `src/App.jsx`. Delete everything inside it and replace it with this skeleton:

```jsx
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>My Portfolio</h1>
    </div>
  );
}

export default App;
```

Save the file. Your browser (with Vite running) should instantly update — this is called **Hot Module Replacement**, and it's one of the best things about Vite. You never need to manually refresh.

Notice `className` instead of `class` — this is the JSX way of setting CSS classes, because `class` is a reserved word in JavaScript.

---

## Step 3: Build the Hero Section as Its Own Component

Instead of writing everything inside `App`, we'll create a separate component for each section. This is the core idea of React: **break the UI into pieces, then assemble them.**

Create a new file: `src/Hero.jsx`

```jsx
function Hero() {
  return (
    <section className="hero">
      <h1>Hi, I'm Alvin 👋</h1>
      <p>I'm a coding instructor who builds clean, beginner-friendly web projects.</p>
      <a href="#projects" className="btn-primary">See My Work</a>
    </section>
  );
}

export default Hero;
```

A few things to notice:
- `export default Hero;` makes this component available to other files.
- The `href="#projects"` will scroll down to the Projects section once we give it that `id`.

Now go back to `App.jsx` and **import and use** it:

```jsx
import './App.css';
import Hero from './Hero';

function App() {
  return (
    <div className="app">
      <Hero />
    </div>
  );
}

export default App;
```

`<Hero />` is how you use a component — just like an HTML tag, but capitalized and self-closing.

Save and check your browser. You should see your hero section.

---

## Step 4: Build the Projects Section — and Learn Props

This is where React really starts to shine. Instead of copy-pasting a "project card" three times, you'll write the card **once** and feed it different data each time using **props** (short for "properties").

Create `src/ProjectCard.jsx`:

```jsx
function ProjectCard({ title, description, link }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noreferrer">View Project →</a>
    </div>
  );
}

export default ProjectCard;
```

What's happening here:
- `{ title, description, link }` — this is **destructuring props**. The component receives an object of props, and we're pulling out the three values we need directly.
- `{title}` inside the JSX — curly braces are how you drop a JavaScript value into your markup. Anything inside `{}` is evaluated as JavaScript.

Now create `src/Projects.jsx`, which will hold your list of projects and render a `ProjectCard` for each one:

```jsx
import ProjectCard from './ProjectCard';

const projectList = [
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

This is one of the most important patterns in React, so let's slow down on it:

- `projectList` is a plain JavaScript array of objects — just data, no React involved yet.
- `.map()` is a normal JavaScript array method. For every object in `projectList`, it returns a `<ProjectCard />` filled with that object's data.
- `key={index}` is **required** by React whenever you render a list. React uses the key to keep track of which item is which, especially when the list changes. Using the array index works fine for a simple static list like this.

Now wire it into `App.jsx`:

```jsx
import './App.css';
import Hero from './Hero';
import Projects from './Projects';

function App() {
  return (
    <div className="app">
      <Hero />
      <Projects />
    </div>
  );
}

export default App;
```

Save and check the browser — you should see three project cards, generated from your array, without writing three separate blocks of markup.

---

## Step 5: Build the Contact Section — and Learn State

Now we'll add a simple contact form. This introduces **state** — a way for a component to "remember" something (like what the user has typed) and re-render when it changes.

Create `src/Contact.jsx`:

```jsx
import { useState } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="contact">
      <h2>Get In Touch</h2>

      {submitted ? (
        <p>Thanks, {name}! I'll get back to you at {email}.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Send</button>
        </form>
      )}
    </section>
  );
}

export default Contact;
```

Breaking down the new concepts:

- `useState('')` creates a piece of state. It returns two things: the current value (`name`) and a function to update it (`setName`). This pattern — `const [value, setValue] = useState(initial)` — is something you'll type constantly in React.
- Every time you call `setName(...)`, React re-renders the component with the new value. This is the "reactive" part of React.
- `onChange={(e) => setName(e.target.value)}` — every time the user types in the input, this function runs and updates state with the input's current value. This is called a **controlled input** because React (not the browser) controls what's shown in the box.
- `e.preventDefault()` in `handleSubmit` stops the form from doing its default behavior (reloading the page).
- The `submitted ? (...) : (...)` is a **ternary operator** — a shorthand if/else. It says: if `submitted` is true, show the thank-you message; otherwise, show the form.

Wire it into `App.jsx`:

```jsx
import './App.css';
import Hero from './Hero';
import Projects from './Projects';
import Contact from './Contact';

function App() {
  return (
    <div className="app">
      <Hero />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
```

Try it in the browser: type a name and email, hit Send, and watch the form swap for a thank-you message — without a single page reload.

---

## Step 6: Style It

Replace the contents of `src/App.css` with this starter styling:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, sans-serif;
  background: #fafafa;
  color: #1a1a1a;
}

.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

/* Hero */
.hero {
  text-align: center;
  padding: 4rem 0;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 1.5rem;
}

.btn-primary {
  display: inline-block;
  background: #1a1a1a;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
}

/* Projects */
.projects {
  padding: 3rem 0;
}

.projects h2 {
  margin-bottom: 1.5rem;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.project-card {
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 1.25rem;
  background: white;
}

.project-card h3 {
  margin-bottom: 0.5rem;
}

.project-card a {
  display: inline-block;
  margin-top: 0.75rem;
  color: #1a1a1a;
  font-weight: 600;
  text-decoration: none;
}

/* Contact */
.contact {
  padding: 3rem 0;
}

.contact form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
}

.contact input {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}

.contact button {
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  background: #1a1a1a;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}
```

Save, and your portfolio should now look like a real, styled one-page site.

---

## Step 7: Your Final File Structure

```
src/
├── App.jsx          ← assembles all sections
├── App.css          ← all your styling
├── Hero.jsx         ← intro section
├── Projects.jsx     ← project list + mapping logic
├── ProjectCard.jsx  ← single reusable card
├── Contact.jsx      ← form with state
├── main.jsx         ← (untouched - Vite's entry point)
└── index.css        ← (you can leave this empty or delete its contents)
```

---

## What You've Actually Learned

| Concept | Where you used it |
|---|---|
| Components | Splitting Hero, Projects, Contact into separate files |
| JSX | Writing HTML-like syntax inside JavaScript functions |
| Props | Passing `title`, `description`, `link` into `ProjectCard` |
| `.map()` rendering | Turning `projectList` into multiple `ProjectCard`s |
| `key` prop | Required identifier when rendering lists |
| State (`useState`) | Tracking form input and submission status |
| Controlled inputs | Form fields whose value is controlled by React state |
| Conditional rendering | Showing the form or the thank-you message |

---

## Where to Go Next

Once this is working, here are natural next steps, roughly in order of difficulty:
1. Add a Skills section using the same `.map()` pattern you used for Projects.
2. Add a dark mode toggle using `useState` (a boolean this time).
3. Move your `projectList` data into a separate `data.js` file and import it.
4. Add simple animations on scroll using a library like Framer Motion.
5. Deploy it for free using Vercel or Netlify.


