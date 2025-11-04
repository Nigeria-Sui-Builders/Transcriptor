import { useState } from 'react'
import { Search, AlertCircle, Loader2 } from 'lucide-react'
import { NoTxData } from './notxData'
import { Button } from './ui/button'
import { TxBreakdown } from './txBreakdown'
import { RenderVisualFlow } from './visualFlow'
import { StoryCard } from './storyCard'
import type { txDataType } from '../lib/types'

const SuiTransactionExplorer = () => {
	const [txDigest, setTxDigest] = useState('')
	const [txData, setTxData] = useState<txDataType | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const fetchTransaction = async (digest: string) => {
		setLoading(true)
		setError(null)
		setTxData(null)

		try {
			const response = await fetch('https://fullnode.testnet.sui.io:443', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					jsonrpc: '2.0',
					id: 1,
					method: 'sui_getTransactionBlock',
					params: [
						digest.trim(),
						{
							showInput: true,
							showRawInput: false,
							showEffects: true,
							showEvents: true,
							showObjectChanges: true,
							showBalanceChanges: true,
						},
					],
				}),
			})

			const data = await response.json()

			if (data.error) {
				throw new Error(data.error.message || 'Transaction not found')
			}

			setTxData(data.result)
		} catch (err) {
			setError(err instanceof Error ? err.message : 'An unknown error occurred')
		} finally {
			setLoading(false)
		}
	}

	const handleSearch = () => {
		if (txDigest.trim()) {
			fetchTransaction(txDigest)
		}
	}

	const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleSearch()
		}
	}

	return (
		<div className="min-h-screen bg-surface">
			<div className="max-w-5xl mx-auto p-6">
				<div className="flex gap-2 mb-12">
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
						<input
							type="text"
							value={txDigest}
							onChange={(e) => setTxDigest(e.target.value)}
							onKeyDown={handleKeyPress}
							placeholder="Paste a transaction hash here and I'll tell you a story..."
							className="w-full pl-10 pr-4 py-4 border-2 rounded-xl text-text border-text focus:outline-none text-sm font-mono shadow-md"
						/>
					</div>
					<button
						onClick={handleSearch}
						disabled={loading || !txDigest.trim()}
						className="px-8 py-4 bg-primary text-text rounded-xl font-bold disabled:bg-gray-600 disabled:cursor-not-allowed transition-all shadow-lg flex items-center gap-2"
					>
						{loading ? (
							<>
								<Loader2 className="w-5 h-5 animate-spin" />
								Reading...
							</>
						) : (
							<>Tell Me!</>
						)}
					</button>
				</div>

				{error && (
					<div className="bg-red-50 border-2 border-red-300 rounded-xl p-5 mb-6 flex items-start gap-3 shadow-md">
						<AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
						<div>
							<h3 className="font-bold text-red-800 text-lg">Oops!</h3>
							<p className="text-red-700">{error}</p>
							<p className="text-red-600 text-sm mt-2">
								Make sure you copied the transaction hash correctly!
							</p>
						</div>
					</div>
				)}

				{txData && (
					<div className="space-y-6">
						{/* Story Card */}
						<StoryCard  txData={txData}/>

						{/* Visual Flow */}
						<RenderVisualFlow txData={txData} />

						<TxBreakdown txData={txData} />

						<Button
							onClick={() => {
								setTxDigest('')
								setTxData(null)
								setError(null)
							}}
							variant="primary"
							className="w-full"
						>
							Tell Me About Another Transaction!
						</Button>
					</div>
				)}

				{!txData && !loading && !error && <NoTxData />}
			</div>
		</div>
	)
}

export default SuiTransactionExplorer
