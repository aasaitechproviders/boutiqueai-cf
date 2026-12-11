import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { SUBDOMAIN_BASE } from './api';

// Store try-on pages on our own subdomains (and pages.dev previews) are kept
// out of search results: each one is a near-empty copy of the same app.
// Stores on their own custom domain stay indexable, since that's their site.
const host = window.location.hostname;
if (host.endsWith('.' + SUBDOMAIN_BASE) || host.endsWith('.pages.dev')) {
  const robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex, follow';
  document.head.appendChild(robots);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
