import type { moveCallType, stringType, txDataType } from "./types"

export const formatAmount = (amount: string) => {
	if (!amount) return '0'
	return (parseInt(amount) / 1_000_000_000).toFixed(4)
}

export const formatAddress = (addr: string) => {
	if (!addr) return ''
	return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

export const getStoryNarrative = (txData:txDataType) => {
	if (!txData) return ''

	const effects = txData.effects
	const sender = txData.transaction?.data?.sender
	const status = effects?.status?.status
	const objectChanges = txData.objectChanges || []
	const balanceChanges = txData.balanceChanges || []

	let story = []

	// Opening
	if (status === 'success') {
		story.push(` Great news! This transaction was successful!`)
	} else {
		story.push(` Oh no! This transaction failed.`)
	}

	// Who did it
	story.push(
		`\n Someone with address ${formatAddress(
			sender
		)} started this transaction.`
	)

	// What happened with objects
	const transferred = objectChanges.filter((c:stringType) => c.type === 'transferred')
	const created = objectChanges.filter((c:stringType) => c.type === 'created')
	const mutated = objectChanges.filter((c:stringType) => c.type === 'mutated')

	if (transferred.length > 0) {
		story.push(
			`\n They sent ${transferred.length} item${
				transferred.length > 1 ? 's' : ''
			} to someone else!`
		)
		transferred.forEach((t) => {
			const recipient = t.owner?.AddressOwner
			story.push(
				`   → Item ${formatAddress(t.objectId)} went to ${formatAddress(
					recipient
				)}`
			)
		})
	}

	if (created.length > 0) {
		story.push(
			`\n ${created.length} brand new item${
				created.length > 1 ? 's were' : ' was'
			} created!`
		)
	}

	if (mutated.length > 0) {
		story.push(
			`\n ${mutated.length} item${
				mutated.length > 1 ? 's were' : ' was'
			} changed or updated.`
		)
	}

	// Balance changes
	if (balanceChanges.length > 0) {
		story.push(`\n Money moved around:`)
		balanceChanges.forEach((change) => {
			const amount = parseFloat(formatAmount(change.amount))
			const owner = formatAddress(change.owner?.AddressOwner)
			if (parseInt(change.amount) < 0) {
				story.push(`   → ${owner} spent ${Math.abs(amount)} SUI`)
			} else {
				story.push(`   → ${owner} received ${amount} SUI`)
			}
		})
	}

	// Gas cost
	const gasUsed = effects?.gasUsed
	if (gasUsed) {
		const totalGas = (
			(parseInt(gasUsed.computationCost) +
				parseInt(gasUsed.storageCost) -
				parseInt(gasUsed.storageRebate)) /
			1_000_000_000
		).toFixed(6)
		story.push(
			`\nTo make this happen, they paid ${totalGas} SUI as a fee (like paying for shipping).`
		)
	}

	// Move calls
	const transactions =
		txData.transaction?.data?.transaction?.transactions || []
	const moveCalls = transactions.filter((t:moveCallType) => t.MoveCall)
	if (moveCalls.length > 0) {
		story.push(
			`\n🎮 They also ran ${moveCalls.length} special program${
				moveCalls.length > 1 ? 's' : ''
			} on the blockchain:`
		)
		moveCalls.forEach((mc: moveCallType) => {
			story.push(
				`   → ${mc.MoveCall.function} (from the ${mc.MoveCall.module} toolbox)`
			)
		})
	}

	return story.join('\n')
}