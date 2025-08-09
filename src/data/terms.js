// Frontend Glossary Terms Database
// Comprehensive collection of frontend development terms with examples and resources

export const glossaryTerms = [
  // HTML Terms
  {
    id: 'html-semantic',
    title: 'Semantic HTML',
    category: 'HTML',
    shortDefinition: 'HTML elements that convey meaning about the content structure.',
    fullDefinition: 'Semantic HTML uses HTML elements that clearly describe their meaning in a human- and machine-readable way. Examples include <header>, <nav>, <main>, <article>, <section>, <aside>, and <footer>.',
    example: `<article>
  <header>
    <h1>Article Title</h1>
    <time datetime="2024-01-01">January 1, 2024</time>
  </header>
  <p>Article content goes here...</p>
</article>`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element',
    icon: '🏗️'
  },
  {
    id: 'html-accessibility',
    title: 'Web Accessibility',
    category: 'HTML',
    shortDefinition: 'Design practices that make websites usable by people with disabilities.',
    fullDefinition: 'Web accessibility ensures that websites, tools, and technologies are designed and developed so that people with disabilities can use them. This includes proper ARIA labels, keyboard navigation, screen reader support, and color contrast.',
    example: `<button 
  aria-label="Close dialog" 
  aria-describedby="close-help"
  onclick="closeDialog()">
  ×
</button>
<div id="close-help" class="sr-only">
  Press to close the current dialog
</div>`,
    learnMoreUrl: 'https://www.w3.org/WAI/WCAG21/quickref/',
    icon: '♿'
  },
  
  // CSS Terms
  {
    id: 'css-flexbox',
    title: 'Flexbox',
    category: 'CSS',
    shortDefinition: 'A CSS layout method for arranging items in rows or columns.',
    fullDefinition: 'CSS Flexible Box Layout (Flexbox) is a layout method that can arrange items in a container efficiently, even when their size is unknown or dynamic. It provides powerful alignment, distribution, and ordering capabilities.',
    example: `.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.item {
  flex: 1;
  min-width: 0;
}`,
    learnMoreUrl: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
    icon: '📦'
  },
  {
    id: 'css-grid',
    title: 'CSS Grid',
    category: 'CSS',
    shortDefinition: 'A powerful 2D layout system for creating complex web layouts.',
    fullDefinition: 'CSS Grid Layout is a two-dimensional layout system that allows you to create complex layouts with rows and columns. It provides precise control over item placement and sizing.',
    example: `.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  grid-gap: 2rem;
  grid-auto-rows: minmax(200px, auto);
}`,
    learnMoreUrl: 'https://css-tricks.com/snippets/css/complete-guide-grid/',
    icon: '🎯'
  },
  {
    id: 'css-variables',
    title: 'CSS Custom Properties',
    category: 'CSS',
    shortDefinition: 'Variables in CSS that can be reused throughout stylesheets.',
    fullDefinition: 'CSS custom properties (CSS variables) allow you to store values that can be reused throughout your stylesheet. They enable dynamic theming and reduce code duplication.',
    example: `:root {
  --primary-color: #3b82f6;
  --spacing-lg: 2rem;
}

.button {
  background-color: var(--primary-color);
  padding: var(--spacing-lg);
}`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties',
    icon: '🎨'
  },

  // JavaScript Terms
  {
    id: 'js-closures',
    title: 'Closures',
    category: 'JavaScript',
    shortDefinition: 'Functions that have access to variables from their outer scope.',
    fullDefinition: 'A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned. Closures are created every time a function is created.',
    example: `function outerFunction(x) {
  // This is the outer function's scope
  
  function innerFunction(y) {
    // Inner function has access to 'x'
    return x + y;
  }
  
  return innerFunction;
}

const addFive = outerFunction(5);
console.log(addFive(3)); // 8`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures',
    icon: '🔒'
  },
  {
    id: 'js-promises',
    title: 'Promises',
    category: 'JavaScript',
    shortDefinition: 'Objects representing the eventual completion of an asynchronous operation.',
    fullDefinition: 'A Promise is an object representing the eventual completion or failure of an asynchronous operation. It allows you to write asynchronous code in a more manageable way than callbacks.',
    example: `const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.5;
      if (success) {
        resolve({ data: 'Hello World' });
      } else {
        reject(new Error('Failed to fetch'));
      }
    }, 1000);
  });
};

fetchData()
  .then(result => console.log(result.data))
  .catch(error => console.error(error));`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise',
    icon: '⏳'
  },
  {
    id: 'js-async-await',
    title: 'Async/Await',
    category: 'JavaScript',
    shortDefinition: 'Syntax for writing asynchronous code that looks synchronous.',
    fullDefinition: 'Async/await is syntactic sugar built on top of Promises, making asynchronous code easier to write and read. The async keyword declares an asynchronous function, while await pauses execution until a Promise resolves.',
    example: `async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

// Usage
const user = await fetchUserData(123);`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
    icon: '🚀'
  },

  // React Terms
  {
    id: 'react-hooks',
    title: 'React Hooks',
    category: 'React',
    shortDefinition: 'Functions that let you use state and lifecycle features in functional components.',
    fullDefinition: 'Hooks are functions that let you "hook into" React features from functional components. They allow you to use state, lifecycle methods, and other React features without writing class components.',
    example: `import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`,
    learnMoreUrl: 'https://reactjs.org/docs/hooks-intro.html',
    icon: '🎣'
  },
  {
    id: 'react-jsx',
    title: 'JSX',
    category: 'React',
    shortDefinition: 'A syntax extension for JavaScript that looks similar to HTML.',
    fullDefinition: 'JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files. It makes React components more readable and easier to write.',
    example: `const Welcome = ({ name, age }) => {
  const isAdult = age >= 18;
  
  return (
    <div className="welcome-card">
      <h1>Hello, {name}!</h1>
      {isAdult ? (
        <p>You are an adult.</p>
      ) : (
        <p>You are a minor.</p>
      )}
      <button onClick={() => alert('Welcome!')}>
        Click me
      </button>
    </div>
  );
};`,
    learnMoreUrl: 'https://reactjs.org/docs/introducing-jsx.html',
    icon: '⚛️'
  },

  // Web APIs
  {
    id: 'dom-manipulation',
    title: 'DOM Manipulation',
    category: 'Web APIs',
    shortDefinition: 'Changing the structure, style, or content of web pages dynamically.',
    fullDefinition: 'DOM (Document Object Model) manipulation involves using JavaScript to dynamically change the structure, style, or content of web pages after they have loaded.',
    example: `// Select elements
const button = document.getElementById('myButton');
const list = document.querySelector('.item-list');

// Create new element
const newItem = document.createElement('li');
newItem.textContent = 'New item';
newItem.className = 'list-item';

// Add event listener
button.addEventListener('click', () => {
  list.appendChild(newItem);
});

// Modify styles
newItem.style.color = 'blue';`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model',
    icon: '🌳'
  },
  {
    id: 'fetch-api',
    title: 'Fetch API',
    category: 'Web APIs',
    shortDefinition: 'Modern way to make HTTP requests in JavaScript.',
    fullDefinition: 'The Fetch API provides a JavaScript interface for accessing and manipulating parts of the HTTP pipeline, such as requests and responses. It provides a more powerful and flexible feature set than XMLHttpRequest.',
    example: `// GET request
const response = await fetch('/api/data');
const data = await response.json();

// POST request
const postResponse = await fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com'
  })
});`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API',
    icon: '📡'
  },

  // Performance & Tools
  {
    id: 'lazy-loading',
    title: 'Lazy Loading',
    category: 'Performance',
    shortDefinition: 'Technique to defer loading of resources until they are needed.',
    fullDefinition: 'Lazy loading is a design pattern that defers the loading of resources until they are actually needed, improving initial page load performance and reducing bandwidth usage.',
    example: `// Image lazy loading
<img 
  src="placeholder.jpg" 
  data-src="actual-image.jpg" 
  loading="lazy"
  alt="Description"
/>

// React component lazy loading
const LazyComponent = React.lazy(() => 
  import('./ExpensiveComponent')
);

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}`,
    learnMoreUrl: 'https://web.dev/lazy-loading/',
    icon: '⚡'
  },
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    category: 'CSS',
    shortDefinition: 'Design approach that makes web pages render well on various devices.',
    fullDefinition: 'Responsive web design is an approach to web design that makes web pages render well on a variety of devices and window or screen sizes, using flexible layouts, images, and CSS media queries.',
    example: `/* Mobile-first approach */
.container {
  width: 100%;
  padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    max-width: 750px;
    margin: 0 auto;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    padding: 2rem;
  }
}`,
    learnMoreUrl: 'https://web.dev/responsive-web-design-basics/',
    icon: '📱'
  },

  // Advanced Concepts
  {
    id: 'web-components',
    title: 'Web Components',
    category: 'Advanced',
    shortDefinition: 'Set of web platform APIs for creating reusable custom elements.',
    fullDefinition: 'Web Components are a set of web platform APIs that allow you to create new custom, reusable, encapsulated HTML tags to use in web pages and web apps.',
    example: `class CustomButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  
  connectedCallback() {
    this.shadowRoot.innerHTML = \`
      <style>
        button {
          background: #007bff;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
        }
      </style>
      <button><slot></slot></button>
    \`;
  }
}

customElements.define('custom-button', CustomButton);`,
    learnMoreUrl: 'https://developer.mozilla.org/en-US/docs/Web/Web_Components',
    icon: '🧩'
  },
  {
    id: 'pwa',
    title: 'Progressive Web App',
    category: 'Advanced',
    shortDefinition: 'Web apps that use modern web capabilities to deliver app-like experiences.',
    fullDefinition: 'Progressive Web Apps (PWAs) are web applications that use modern web capabilities to deliver an app-like experience to users. They work offline, are installable, and provide native app features.',
    example: `// Service Worker registration
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(registration => {
      console.log('SW registered:', registration);
    })
    .catch(error => {
      console.log('SW registration failed:', error);
    });
}

// Web App Manifest
{
  "name": "My PWA",
  "short_name": "PWA",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000"
}`,
    learnMoreUrl: 'https://web.dev/progressive-web-apps/',
    icon: '📲'
  },

  // FAANG & Industry Standard Terms
  {
    id: 'typescript',
    title: 'TypeScript',
    category: 'JavaScript',
    shortDefinition: 'Strongly typed programming language that builds on JavaScript.',
    fullDefinition: 'TypeScript is a programming language developed by Microsoft that adds static type definitions to JavaScript. It helps catch errors during development and provides better tooling support.',
    example: `interface User {
  id: number;
  name: string;
  email: string;
  isActive?: boolean;
}

function createUser(userData: User): User {
  return {
    ...userData,
    isActive: userData.isActive ?? true
  };
}

const newUser: User = createUser({
  id: 1,
  name: "John Doe",
  email: "john@example.com"
});`,
    learnMoreUrl: 'https://www.typescriptlang.org/',
    icon: '🔷'
  },
  {
    id: 'graphql',
    title: 'GraphQL',
    category: 'Web APIs',
    shortDefinition: 'Query language and runtime for APIs that allows clients to request specific data.',
    fullDefinition: 'GraphQL is a query language for APIs and a runtime for executing those queries. It allows clients to request exactly the data they need, making APIs more efficient and flexible.',
    example: `// GraphQL Query
query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    email
    posts {
      title
      createdAt
    }
  }
}

// Apollo Client usage
import { useQuery, gql } from '@apollo/client';

const GET_USER = gql\`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
    }
  }
\`;

function UserProfile({ userId }) {
  const { loading, error, data } = useQuery(GET_USER, {
    variables: { id: userId }
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <div>{data.user.name}</div>;
}`,
    learnMoreUrl: 'https://graphql.org/',
    icon: '🔗'
  },
  {
    id: 'webpack',
    title: 'Webpack',
    category: 'Performance',
    shortDefinition: 'Module bundler that compiles JavaScript modules and assets for the web.',
    fullDefinition: 'Webpack is a static module bundler for modern JavaScript applications. It builds a dependency graph and bundles modules into optimized assets for the browser.',
    example: `// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    })
  ]
};`,
    learnMoreUrl: 'https://webpack.js.org/',
    icon: '📦'
  },
  {
    id: 'redux',
    title: 'Redux',
    category: 'React',
    shortDefinition: 'Predictable state container for JavaScript applications.',
    fullDefinition: 'Redux is a predictable state container for JavaScript apps. It helps manage application state in a predictable way using actions, reducers, and a single store.',
    example: `// Redux Store Setup
import { createStore } from 'redux';

// Action Types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';

// Action Creators
const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });

// Reducer
const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    default:
      return state;
  }
};

// Store
const store = createStore(counterReducer);

// React Component with Redux
import { useSelector, useDispatch } from 'react-redux';

function Counter() {
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}`,
    learnMoreUrl: 'https://redux.js.org/',
    icon: '🏪'
  },
  {
    id: 'next-js',
    title: 'Next.js',
    category: 'React',
    shortDefinition: 'React framework with server-side rendering and static site generation.',
    fullDefinition: 'Next.js is a React framework that provides features like server-side rendering, static site generation, API routes, and automatic code splitting for production-ready applications.',
    example: `// pages/index.js - Next.js Page
import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Home({ posts }) {
  return (
    <div>
      <Head>
        <title>My Next.js App</title>
        <meta name="description" content="Generated by Next.js" />
      </Head>
      
      <main>
        <h1>Welcome to Next.js!</h1>
        {posts.map(post => (
          <article key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </main>
    </div>
  );
}

// Static Site Generation
export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return {
    props: { posts },
    revalidate: 60 // Regenerate page every 60 seconds
  };
}`,
    learnMoreUrl: 'https://nextjs.org/',
    icon: '⚡'
  },
  {
    id: 'docker',
    title: 'Docker',
    category: 'DevOps',
    shortDefinition: 'Platform for developing, shipping, and running applications in containers.',
    fullDefinition: 'Docker is a containerization platform that packages applications and their dependencies into lightweight, portable containers that can run consistently across different environments.',
    example: `# Dockerfile for React App
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

# docker-compose.yml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3000:80"
    environment:
      - NODE_ENV=production
  backend:
    image: node:18-alpine
    ports:
      - "5000:5000"
    volumes:
      - ./backend:/app
    working_dir: /app
    command: npm start`,
    learnMoreUrl: 'https://docs.docker.com/',
    icon: '🐳'
  },
  {
    id: 'ci-cd',
    title: 'CI/CD',
    category: 'DevOps',
    shortDefinition: 'Continuous Integration and Continuous Deployment practices.',
    fullDefinition: 'CI/CD is a method to frequently deliver apps by introducing automation into the stages of app development. It includes continuous integration, continuous delivery, and continuous deployment.',
    example: `# GitHub Actions Workflow (.github/workflows/deploy.yml)
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
      - name: Run linting
        run: npm run lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build application
        run: |
          npm ci
          npm run build
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=build
        env:
          NETLIFY_AUTH_TOKEN: \${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: \${{ secrets.NETLIFY_SITE_ID }}`,
    learnMoreUrl: 'https://docs.github.com/en/actions',
    icon: '🔄'
  },
  {
    id: 'micro-frontends',
    title: 'Micro Frontends',
    category: 'Architecture',
    shortDefinition: 'Architectural approach to break frontend monoliths into smaller, manageable pieces.',
    fullDefinition: 'Micro frontends extend the microservices concept to frontend development, allowing teams to work independently on different parts of a web application.',
    example: `// Module Federation with Webpack 5
// Host Application (webpack.config.js)
const ModuleFederationPlugin = require('@module-federation/webpack');

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        mfe1: 'mfe1@http://localhost:3001/remoteEntry.js',
        mfe2: 'mfe2@http://localhost:3002/remoteEntry.js'
      }
    })
  ]
};

// Remote Application (webpack.config.js)
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'mfe1',
      filename: 'remoteEntry.js',
      exposes: {
        './Button': './src/Button',
        './Header': './src/Header'
      }
    })
  ]
};

// Using Remote Component
import React, { Suspense } from 'react';
const RemoteButton = React.lazy(() => import('mfe1/Button'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RemoteButton />
    </Suspense>
  );
}`,
    learnMoreUrl: 'https://micro-frontends.org/',
    icon: '🏗️'
  },
  {
    id: 'serverless',
    title: 'Serverless',
    category: 'Architecture',
    shortDefinition: 'Cloud computing model where the cloud provider manages server infrastructure.',
    fullDefinition: 'Serverless computing allows developers to build and run applications without managing servers. The cloud provider automatically provisions, scales, and manages the infrastructure.',
    example: `// AWS Lambda Function
exports.handler = async (event) => {
  const { name } = JSON.parse(event.body);
  
  try {
    // Process the request
    const result = await processUserData(name);
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        message: 'Success',
        data: result
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Internal Server Error',
        error: error.message
      })
    };
  }
};

// Vercel Serverless Function (api/hello.js)
export default function handler(req, res) {
  const { name = 'World' } = req.query;
  res.status(200).json({ message: \`Hello \${name}!\` });
}`,
    learnMoreUrl: 'https://aws.amazon.com/serverless/',
    icon: '☁️'
  },
  {
    id: 'jamstack',
    title: 'JAMstack',
    category: 'Architecture',
    shortDefinition: 'Modern web development architecture based on JavaScript, APIs, and Markup.',
    fullDefinition: 'JAMstack is a modern web development architecture that delivers better performance, higher security, lower cost of scaling, and better developer experience.',
    example: `// Gatsby.js JAMstack Example
import React from 'react';
import { graphql } from 'gatsby';

export default function BlogPost({ data }) {
  const post = data.markdownRemark;
  
  return (
    <article>
      <h1>{post.frontmatter.title}</h1>
      <p>{post.frontmatter.date}</p>
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}

export const query = graphql\`
  query($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
      }
    }
  }
\`;

// Netlify CMS Config
backend:
  name: git-gateway
  branch: main

media_folder: static/img
public_folder: /img

collections:
  - name: blog
    label: Blog
    folder: content/blog
    create: true
    slug: '{{year}}-{{month}}-{{day}}-{{slug}}'
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Date, name: date, widget: datetime }
      - { label: Body, name: body, widget: markdown }`,
    learnMoreUrl: 'https://jamstack.org/',
    icon: '🥞'
  },
  {
    id: 'web-vitals',
    title: 'Web Vitals',
    category: 'Performance',
    shortDefinition: 'Essential metrics for measuring user experience on the web.',
    fullDefinition: 'Web Vitals are a set of useful metrics that aim to capture the user experience of a web page. Core Web Vitals are the subset that applies to all web pages.',
    example: `// Measuring Core Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  // Send to your analytics service
  gtag('event', metric.name, {
    event_category: 'Web Vitals',
    event_label: metric.id,
    value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    non_interaction: true,
  });
}

// Measure all Core Web Vitals
getCLS(sendToAnalytics);  // Cumulative Layout Shift
getFID(sendToAnalytics);  // First Input Delay
getLCP(sendToAnalytics);  // Largest Contentful Paint
getFCP(sendToAnalytics);  // First Contentful Paint
getTTFB(sendToAnalytics); // Time to First Byte

// Performance Observer API
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.entryType === 'largest-contentful-paint') {
      console.log('LCP:', entry.startTime);
    }
  }
});

observer.observe({ entryTypes: ['largest-contentful-paint'] });`,
    learnMoreUrl: 'https://web.dev/vitals/',
    icon: '📊'
  }
];

// Helper functions for data manipulation
export const getTermsByCategory = (category) => {
  return glossaryTerms.filter(term => term.category === category);
};

export const getCategories = () => {
  return [...new Set(glossaryTerms.map(term => term.category))];
};

export const searchTerms = (query) => {
  if (!query) return glossaryTerms;
  
  const lowercaseQuery = query.toLowerCase();
  return glossaryTerms.filter(term => 
    term.title.toLowerCase().includes(lowercaseQuery) ||
    term.shortDefinition.toLowerCase().includes(lowercaseQuery) ||
    term.category.toLowerCase().includes(lowercaseQuery)
  );
};

export const getRandomTerm = () => {
  return glossaryTerms[Math.floor(Math.random() * glossaryTerms.length)];
};

export const getTermById = (id) => {
  return glossaryTerms.find(term => term.id === id);
};
