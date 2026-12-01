import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import API from './API';
import App from './App';

if (typeof window !== 'undefined') {
  window.__atoraxApiBase = API;
}

// Global Auth Store & Storage Proxy (Zero-Latency Tab Isolation)
if (typeof window !== 'undefined') {
  window.AtoraxAuth = window.AtoraxAuth || {};
  const urlParams = new URLSearchParams(window.location.search);
  const impToken = urlParams.get('impToken');
  const impType = urlParams.get('impType');

  if (impToken && impType) {
    const data = {
      token: impToken,
      id: urlParams.get('impId'),
      name: urlParams.get('impName'),
      role: urlParams.get('impRole'),
      type: impType,
    };
    window.AtoraxAuth[impType] = data.token;
    if (data.id) window.AtoraxAuth[impType.replace('Token', 'Id')] = data.id;
    if (data.name) window.AtoraxAuth[impType.replace('Token', 'Name')] = data.name;
    if (data.role) window.AtoraxAuth.designation = data.role;

    sessionStorage.setItem(impType, data.token);
    if (data.id) sessionStorage.setItem(impType.replace('Token', 'Id'), data.id);
    if (data.name) sessionStorage.setItem(impType.replace('Token', 'Name'), data.name);
    if (data.role) sessionStorage.setItem('designation', data.role);

    const now = Date.now().toString();
    sessionStorage.setItem('sessionStartTime', now);
    sessionStorage.setItem('advTeamSessionStartTime', now);
    window.AtoraxAuth.sessionStartTime = now;
    window.AtoraxAuth.advTeamSessionStartTime = now;

    setTimeout(() => {
      window.history.replaceState({}, document.title, window.location.pathname);
    }, 100);
  }

  const originalGetItem = localStorage.getItem;
  localStorage.getItem = function (key) {
    if (window.AtoraxAuth[key]) return window.AtoraxAuth[key];
    const sessionVal = sessionStorage.getItem(key);
    if (sessionVal !== null) return sessionVal;
    return originalGetItem.call(localStorage, key);
  };

  const originalSetItem = localStorage.setItem;
  localStorage.setItem = function (key, value) {
    const isIsolated = !!(sessionStorage.getItem('bdaToken') || sessionStorage.getItem('advTeamToken') || sessionStorage.getItem('operationToken'));
    if (isIsolated) {
      sessionStorage.setItem(key, value);
      window.AtoraxAuth[key] = value;
    } else {
      originalSetItem.call(localStorage, key, value);
    }
  };
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);
