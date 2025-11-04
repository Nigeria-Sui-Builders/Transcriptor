export interface moveCallType {
	MoveCall: {
		function: string
		module: string
	}
}

export type stringType = {
	type: string
}

export interface balanceChangeType {
	owner: {
		AddressOwner: string
	}
	amount: string
}

export interface txDataType {
	transaction: {
		data: {
			transaction: {
				transactions: [t: moveCallType]
			}
			sender: string
		}
	}
	effects: {
		status: {
			status: string
		}
		gasUsed: {
			computationCost: string
			storageCost: string
			storageRebate: string
			nonRefundableStorageFee: string
		}
	}
	objectChanges: [
		{
			type: string
			sender: string
			owner: {
				AddressOwner: string
			}
			objectType: string
			objectId: string
		}
	]
	balanceChanges: [
		{
			owner: {
				AddressOwner: string
			}
			coinType: string
			amount: string
		}
	]
}