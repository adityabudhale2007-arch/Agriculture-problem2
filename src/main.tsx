import React from 'react';
import {createRoot} from 'react-dom/client';
import {BarChart3, Leaf, MapPinned, ShieldCheck, Sprout, Truck} from 'lucide-react';
import './styles.css';

const features = [
  {
    icon: <Sprout aria-hidden="true" />,
    title: 'Crop intelligence',
    text: 'Track crop demand, expected yield, and quality signals from one farmer-friendly dashboard.',
  },
  {
    icon: <BarChart3 aria-hidden="true" />,
    title: 'Smart pricing',
    text: 'Compare market trends and receive suggested price bands before negotiating with buyers.',
  },
  {
    icon: <Truck aria-hidden="true" />,
    title: 'Logistics planning',
    text: 'Coordinate pickup windows, route planning, and delivery readiness for perishable produce.',
  },
  {
    icon: <ShieldCheck aria-hidden="true" />,
    title: 'Verified network',
    text: 'Help farmers and buyers build trust with profile, order, and produce verification workflows.',
  },
];

const metrics = [
  ['42K+', 'farmers ready to connect'],
  ['18%', 'average logistics savings target'],
  ['24/7', 'AI-assisted market guidance'],
];

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="FarmConnect AI home">
            <Leaf aria-hidden="true" />
            <span>FarmConnect AI</span>
          </a>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#workflow">Workflow</a>
            <a href="#deploy">Deploy</a>
          </div>
        </nav>

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Agricultural commerce network</p>
            <h1 id="hero-title">Connect farmers, buyers, pricing, and logistics in one AI-ready platform.</h1>
            <p className="lead">
              FarmConnect AI helps agricultural teams discover fair prices, plan delivery, and move produce from
              farm to market with clear, trustworthy workflows.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#features">Explore features</a>
              <a className="button secondary" href="#deploy">Vercel-ready</a>
            </div>
          </div>

          <aside className="insight-card" aria-label="Market snapshot">
            <div className="card-header">
              <MapPinned aria-hidden="true" />
              <span>Today&apos;s route plan</span>
            </div>
            <div className="route-map">
              <span className="pin pin-a" />
              <span className="pin pin-b" />
              <span className="pin pin-c" />
            </div>
            <dl className="quote-list">
              <div>
                <dt>Tomatoes</dt>
                <dd>₹28–32/kg</dd>
              </div>
              <div>
                <dt>Onions</dt>
                <dd>₹20–24/kg</dd>
              </div>
              <div>
                <dt>Potatoes</dt>
                <dd>₹16–19/kg</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="metrics" aria-label="Platform metrics">
        {metrics.map(([value, label]) => (
          <div className="metric" key={value}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="section" id="features" aria-labelledby="features-title">
        <p className="eyebrow">What it solves</p>
        <h2 id="features-title">Purpose-built tools for farm-to-market decisions.</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section workflow" id="workflow" aria-labelledby="workflow-title">
        <div>
          <p className="eyebrow">How it works</p>
          <h2 id="workflow-title">A simple workflow for faster produce movement.</h2>
        </div>
        <ol className="steps">
          <li>List crop details, available quantity, expected harvest date, and pickup location.</li>
          <li>Review AI-ready price guidance and match with nearby verified buyers.</li>
          <li>Confirm negotiation, delivery window, and logistics notes before dispatch.</li>
        </ol>
      </section>

      <section className="section deploy" id="deploy" aria-labelledby="deploy-title">
        <div>
          <p className="eyebrow">Deployment fixed</p>
          <h2 id="deploy-title">This project now builds as a Vite app and includes Vercel routing.</h2>
          <p>
            Push the branch to GitHub, import it in Vercel, and keep the default build command
            <code> npm run build </code> with output directory <code>dist</code>.
          </p>
        </div>
      </section>
    </main>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found.');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
