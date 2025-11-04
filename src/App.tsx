import NavBar from "./components/navbar"
import SuiTransactionExplorer from "./components/suiTxExplorer"


function App() {
	return (
		<div className='bg-surface min-h-screen transition-colors duration-300'>
			<NavBar />
			<SuiTransactionExplorer />
		</div>
	)
}

export default App
