import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import 'katex/dist/katex.min.css'
import './styles/app.css'
import App from './app/App'
import { startOffline } from './app/offline'

createRoot(document.getElementById('root')!).render(<HashRouter><App /></HashRouter>)
startOffline()
