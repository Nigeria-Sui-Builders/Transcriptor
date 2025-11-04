import type { txDataType } from "../lib/types"
import { ContainerWrapper } from "./ui/container"

export const TxBreakdown = ({txData}:{txData:txDataType}) => {
	return (
		<ContainerWrapper>
			<h3 className="text-xl font-bold text-accent mb-4">More Details</h3>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
				<div className="bg-surface rounded-lg p-4">
					<p className="text-sm text-text-muted mb-1">Status</p>
					<p className= {`text-2xl font-bold ${txData.effects?.status?.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>
						{txData.effects?.status?.status === 'success'
							? '✓ Success'
							: '✗ Failed'}
					</p>
				</div>

				<div className="bg-surface rounded-lg p-4">
					<p className="text-sm text-text-muted mb-1">Items Changed</p>
					<p className="text-2xl font-bold text-text">
						{txData.objectChanges?.length || 0}
					</p>
				</div>

				<div className="bg-surface rounded-lg p-4">
					<p className="text-sm text-text-muted mb-1">Gas Fee</p>
					<p className="text-2xl font-bold text-text">
						{(() => {
							const gasUsed = txData.effects?.gasUsed
							if (!gasUsed) return '0'
							return (
								(parseInt(gasUsed.computationCost) +
									parseInt(gasUsed.storageCost) -
									parseInt(gasUsed.storageRebate)) /
								1_000_000_000
							).toFixed(6)
						})()}{' '}
						SUI
					</p>
				</div>
			</div>
		</ContainerWrapper>
	)
}
