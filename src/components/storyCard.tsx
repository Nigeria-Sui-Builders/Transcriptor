import type { txDataType } from '../lib/types'
import { getStoryNarrative } from '../lib/utils'
import { ContainerWrapper } from './ui/container'

export const StoryCard = ({ txData }:{txData:txDataType}) => {
	return (
		<ContainerWrapper>
			<h2 className="text-2xl font-bold text-accent mb-4 flex items-center gap-2">
				Here's What Happened
			</h2>
			<div className="bg-surface rounded-xl p-6">
				<pre className="whitespace-pre-wrap font-sans text-text leading-relaxed text-lg">
					{getStoryNarrative(txData)}
				</pre>
			</div>
		</ContainerWrapper>
	)
}
