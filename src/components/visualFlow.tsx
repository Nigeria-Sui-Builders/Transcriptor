import type { balanceChangeType, moveCallType, stringType, txDataType } from "../lib/types"
import { formatAddress, formatAmount } from "../lib/utils"
import { ArrowRight, CheckCircle, Coins, FileEdit, Send, User, XCircle, Zap } from "lucide-react"
import { ContainerWrapper } from "./ui/container"

export const RenderVisualFlow = ({txData}:{txData:txDataType}) => {
	if (!txData) return null

	const sender = txData.transaction?.data?.sender
	const objectChanges = txData.objectChanges || []
	const balanceChanges:balanceChangeType[] = txData.balanceChanges || []
	const status = txData.effects?.status?.status
	const gasUsed = txData.effects?.gasUsed
	const totalGas = gasUsed
		? (
				(parseInt(gasUsed.computationCost) +
					parseInt(gasUsed.storageCost) -
					parseInt(gasUsed.storageRebate)) /
				1_000_000_000
		  ).toFixed(6)
		: '0'

	const transferred = objectChanges.filter((c: stringType) => c.type === 'transferred')
	const created = objectChanges.filter((c: stringType) => c.type === 'created')
	const mutated = objectChanges.filter((c: stringType) => c.type === 'mutated')

	const transactions = txData.transaction?.data?.transaction?.transactions || []
	const moveCalls = transactions.filter((t: moveCallType) => t.MoveCall)
	
	return (
		<ContainerWrapper>
			<h3 className="text-2xl font-bold text-accent mb-8 flex items-center gap-2">
				Transaction Storyboard
			</h3>

			<div className="relative">
				{/* Timeline */}
				<div className="absolute left-1/2 top-0 bottom-0 w-1 bg-surface transform -translate-x-1/2 hidden md:block"></div>

				{/* Step 1: Sender Initiates */}
				<div className="mb-12 relative">
					<div className="flex flex-col md:flex-row items-center gap-6">
						<div className="flex-1 md:text-right">
							<div className="bg-surface rounded-xl p-6 shadow-lg inline-block">
								<h4 className="font-bold text-blue-500 mb-2 text-lg">
									Transaction Started
								</h4>
								<div className="flex items-center gap-3 justify-end">
									<div>
										<p className="text-sm text-text-muted">The Sender</p>
										<p className="font-mono text-xs text-text bg-text/10 px-3 py-1 rounded-full mt-1">
											{formatAddress(sender)}
										</p>
									</div>
									<div className="bg-blue-400 text-white rounded-full p-4 shadow-xl">
										<User className="w-8 h-8" />
									</div>
								</div>
								<p className="text-sm text-text-muted mt-3 italic">
									"I want to do something on the blockchain!"
								</p>
							</div>
						</div>
						<div className="hidden md:block w-8 h-8 bg-blue-500 rounded-full border-4 border-white shadow-lg z-10"></div>
						<div className="flex-1"></div>
					</div>
				</div>

				{/* Arrow Down */}
				<div className="flex justify-center mb-12">
					<div className="flex flex-col items-center">
						<ArrowRight className="w-8 h-8 text-blue-500 transform rotate-90" />
					</div>
				</div>

				{/* Step 2: Function Calls */}
				{moveCalls.length > 0 && (
					<>
						<div className="mb-12 relative">
							<div className="flex flex-col md:flex-row items-center gap-6">
								<div className="flex-1"></div>
								<div className="hidden md:block w-8 h-8 bg-purple-500 rounded-full border-4 border-white shadow-lg z-10"></div>
								<div className="flex-1 md:text-left">
									<div className="bg-surface rounded-xl p-6 shadow-lg inline-block">
										<h4 className="font-bold text-purple-500 mb-2 text-lg">
											Smart Contract Called
										</h4>
										<div className="flex items-center gap-3">
											<div className="bg-purple-400 text-white rounded-full p-4 shadow-xl">
												<Zap className="w-8 h-8" />
											</div>
											<div>
												<p className="text-sm text-text-muted">
													Running programs
												</p>
												<p className="font-semibold text-purple-600">
													{moveCalls.length} function
													{moveCalls.length > 1 ? 's' : ''}
												</p>
											</div>
										</div>
										<div className="mt-3 space-y-1">
											{moveCalls.slice(0, 2).map((mc: moveCallType, idx: number) => (
												<div
													key={idx}
													className="bg-text/10 px-3 py-2 rounded text-text text-sm"
												>
													{mc.MoveCall.function}
												</div>
											))}
											{moveCalls.length > 2 && (
												<div className="text-xs text-text-muted">
													+{moveCalls.length - 2} more
												</div>
											)}
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="flex justify-center mb-12">
							<ArrowRight className="w-8 h-8 text-purple-500 transform rotate-90" />
						</div>
					</>
				)}

				{/* Step 3: Operations */}
				{(created.length > 0 || mutated.length > 0 || transferred.length > 0) && (
					<>
						<div className="mb-12 relative">
							<div className="flex flex-col md:flex-row items-center gap-6">
								<div className="flex-1 md:text-right">
									<div className="bg-surface rounded-xl p-6 shadow-lg inline-block">
										<h4 className="font-bold text-orange-500 mb-2 text-lg">
											Blockchain Updated
										</h4>
										<div className="flex items-center gap-3 justify-end">
											<div>
												<p className="text-sm text-text-muted">
													Operations performed
												</p>
												<div className="flex gap-2 mt-2 flex-wrap justify-end">
													{created.length > 0 && (
														<span className="bg-text/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">
															{created.length} created
														</span>
													)}
													{mutated.length > 0 && (
														<span className="bg-text/20 text-orange-400 px-3 py-1 rounded-full text-xs font-semibold">
															{mutated.length} modified
														</span>
													)}
													{transferred.length > 0 && (
														<span className="bg-text/20 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold">
															{transferred.length} transferred
														</span>
													)}
												</div>
											</div>
											<div className="bg-orange-400 text-white rounded-full p-4 shadow-xl">
												<FileEdit className="w-8 h-8" />
											</div>
										</div>
									</div>
								</div>
								<div className="hidden md:block w-8 h-8 bg-orange-500 rounded-full border-4 border-white shadow-lg z-10"></div>
								<div className="flex-1"></div>
							</div>
						</div>

						<div className="flex justify-center mb-12">
							<ArrowRight className="w-8 h-8 text-orange-500 transform rotate-90" />
						</div>
					</>
				)}

				{/* Step 4: Items Sent to Recipients */}
				{transferred.length > 0 || balanceChanges.length > 0 && (
					<>
						<div className="mb-12 relative">
							<div className="flex flex-col md:flex-row items-center gap-6">
								<div className="flex-1"></div>
								<div className="hidden md:block w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg z-10"></div>
								<div className="flex-1 md:text-left">
									<div className="bg-surface rounded-xl p-6 shadow-lg inline-block">
										<h4 className="font-bold text-green-500 mb-2 text-lg">
											Items Delivered
										</h4>
										<div className="flex items-center gap-3">
											<div className="bg-green-400 text-white rounded-full p-4 shadow-xl">
												<Send className="w-8 h-8" />
											</div>
											<div>
												<p className="text-sm text-text-muted">Recipients</p>
												<p className="font-semibold text-text">
													{balanceChanges.length} address
													{balanceChanges.length > 1 ? 'es' : ''}
												</p>
											</div>
										</div>
										<div className="mt-3 space-y-2">
											{Array.from(balanceChanges)
												.slice(0,2)
												.map((balanceChange, idx:number) => (
													<div
														key={idx}
														className="flex items-center gap-2 bg-text/20 px-3 py-2 rounded"
													>
														<User className="w-4 h-4 text-text" />
														<span className="font-mono text-xs text-text">
															{
																(parseInt(balanceChange.amount) < 0) ?
																`${formatAddress(balanceChange?.owner.AddressOwner)} spent ${formatAmount(balanceChange.amount)} SUI`
																:
																`${formatAddress(balanceChange?.owner?.AddressOwner)} received ${formatAmount(balanceChange.amount)} SUI`
															}
														</span>
													</div>
												))}
											{balanceChanges.length > 2 && (
												<div className="text-xs text-gray-500">
													+{balanceChanges.length - 2} more recipients
												</div>
											)}
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="flex justify-center mb-12">
							<ArrowRight className="w-8 h-8 text-green-500 transform rotate-90" />
						</div>
					</>
				)}

				{/* Step 5: Gas Payment */}
				<div className="mb-12 relative">
					<div className="flex flex-col md:flex-row items-center gap-6">
						<div className="flex-1 md:text-right">
							<div className="bg-surface rounded-xl p-6 shadow-lg inline-block">
								<h4 className="font-bold text-yellow-500 mb-2 text-lg">
									Gas Fee Paid
								</h4>
								<div className="flex items-center gap-3 justify-end">
									<div>
										<p className="text-sm text-text-muted">Transaction cost</p>
										<p className="font-mono text-2xl font-bold text-text mt-1">
											{totalGas} SUI
										</p>
										<p className="text-xs text-text-muted mt-1 italic">
											(This is like the shipping fee)
										</p>
									</div>
									<div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-white rounded-full p-4 shadow-xl">
										<Coins className="w-8 h-8" />
									</div>
								</div>
							</div>
						</div>
						<div className="hidden md:block w-8 h-8 bg-yellow-500 rounded-full border-4 border-white shadow-lg z-10"></div>
						<div className="flex-1"></div>
					</div>
				</div>

				<div className="flex justify-center mb-12">
					<ArrowRight className="w-8 h-8 text-yellow-500 transform rotate-90" />
				</div>

				{/* Step 6: Final Status */}
				<div className="relative">
					<div className="flex flex-col md:flex-row items-center gap-6">
						<div className="flex-1"></div>
						<div
							className={`hidden md:block w-8 h-8 rounded-full border-4 border-white shadow-lg z-10 ${
								status === 'success' ? 'bg-green-500' : 'bg-red-500'
							}`}
						></div>
						<div className="flex-1 md:text-left">
							<div
								className='bg-surface rounded-xl p-6 shadow-lg inline-block'
							>
								<h4
									className={`font-bold mb-2 text-lg ${
										status === 'success' ? 'text-green-500' : 'text-red-500'
									}`}
								>
									Transaction Complete!
								</h4>
								<div className="flex items-center gap-3">
									<div
										className={`text-white rounded-full p-4 shadow-xl ${
											status === 'success' ? 'bg-green-400' : 'bg-red-400'
										}`}
									>
										{status === 'success' ? (
											<CheckCircle className="w-8 h-8" />
										) : (
											<XCircle className="w-8 h-8" />
										)}
									</div>
									<div>
										<p className='text-2xl font-bold text-text'>
											{status === 'success' ? '✓ Success!' : '✗ Failed'}
										</p>
										<p className="text-sm text-text-muted mt-1">
											{status === 'success'
												? 'Everything went smoothly!'
												: 'Something went wrong'}
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</ContainerWrapper>
	)
}
