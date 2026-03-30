import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/scss/main.scss'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
const client = new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={client}>
       <App />
  </QueryClientProvider>
)
