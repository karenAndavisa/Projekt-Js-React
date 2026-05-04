/*Punto de entrada de la aplicacion. Aqui se monta React, Provider de Redux y el Router */

import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import ReactDom from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import { AppRouter } from './routes/AppRouter.js'

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppRouter />
    </Provider>
  </React.StrictMode>
);
