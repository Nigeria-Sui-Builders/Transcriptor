import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './providers/theme'
import { SearchProvider } from './providers/search.tsx'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<ThemeProvider>
			<SearchProvider>
				<App />
			</SearchProvider>
		</ThemeProvider>
	</StrictMode>
)
