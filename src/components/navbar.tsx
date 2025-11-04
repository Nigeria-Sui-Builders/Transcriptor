import { Search } from 'lucide-react'
import { useSearch } from '../hooks/useSearch'
import ThemeToggle from './toggletheme'

export default function NavBar() {
	const { isFirstSearch } = useSearch()
	return (
		<nav className="px-16 py-4">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					<p className="text-3xl font-bold text-text">Transcriptor</p>
					<div className='space-x-3'>
						<ThemeToggle />
						{isFirstSearch && (
							<button
								onClick={() => {}}
								className="text-2xl bg-text/10 p-2 rounded-xl transition"
							>
								{<Search color="white" />}
							</button>
						)}
					</div>
				</div>
			</div>
		</nav>
	)
}
