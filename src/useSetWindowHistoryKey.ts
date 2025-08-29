'use client';

import { useAppRouterEvents } from './useAppRouterEvents';

declare global {
	interface Window {
		historyKey: string;
	}
}

const useSetWindowHistoryKey = () => {
	useAppRouterEvents({
		onNavigateStart: ({ nextHistoryKey }) => {
			window.historyKey = nextHistoryKey;
		},
	});
};

export { useSetWindowHistoryKey };
