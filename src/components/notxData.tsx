import { Package } from "lucide-react"

export const NoTxData = () => {
	return (
		<div className="bg-text/10 rounded-2xl shadow-xl p-12 text-center">
			<div className="bg-text/30 w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6">
				<Package className="w-20 h-20 text-outline" />
			</div>
			<h3 className="text-2xl font-bold text-text mb-3">
				Ready to here a Story!
			</h3>
			<p className="text-text-muted text-lg">
				Paste a transaction digest above and I'll explain everything in simple
				words
			</p>
		</div>
	)
}
