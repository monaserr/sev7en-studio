import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { StoreProvider } from './context/StoreContext.jsx';
import './index.css';

// HashRouter (not BrowserRouter) on purpose: the built dist/ can be served
// from any static host, sub-path or plain file preview with no server
// rewrites — routes live after the #, e.g. #/shop, #/product/onyx-crew.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </HashRouter>
  </StrictMode>,
);
