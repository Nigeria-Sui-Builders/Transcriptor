import { useContext } from 'react'
import { SearchContext } from '../providers/search'
// Custom hook for consuming theme
export const useSearch = () => {
	const context = useContext(SearchContext)
	if (!context) {
		throw new Error('useSearch must be used within a search provider')
	}
	return context
}