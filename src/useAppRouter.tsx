import { useCallback, useContext } from 'react';

import { RouterProviderContext } from './RouterContext';
import { generateUid } from './uid';
import { INITIAL_HISTORY_KEY, useLocationStore } from './useLocationStore';

type AppRouter = {
	back: () => void;
	getHistoryKey: () => string;
	navigate: (path: string) => void;
	pathname: string;
	prefetch: (route: string) => void;
	restartApp: () => void;
};

const useAppRouter = (): AppRouter => {
	const context = useContext(RouterProviderContext);
	const keys = useLocationStore((store) => store.keys);
	const pathname = useLocationStore((store) => store.pathname);
	const clearKeys = useLocationStore((store) => store.clear);
	const setNavigation = useLocationStore((store) => store.setNavigation);
	const getHistoryKey = useCallback(
		() => window.historyKey || INITIAL_HISTORY_KEY,
		[]
	);

	const back = useCallback(() => {
		const prevKey = keys[keys.length - 2] || INITIAL_HISTORY_KEY;
		setNavigation({ event: 'back', nextId: prevKey });
	}, [keys, setNavigation]);

	const navigate = useCallback(
		(path: string) => {
			if (navigator.onLine === false) {
				return;
			}

			const nextId = generateUid();
			setNavigation({ event: path, nextId });
		},
		[setNavigation]
	);

	const restartApp = useCallback(() => {
		clearKeys();
		setNavigation({ event: 'restartApp', nextId: INITIAL_HISTORY_KEY });
	}, [clearKeys, setNavigation]);

	return {
		back,
		getHistoryKey,
		navigate,
		pathname,
		prefetch: context.prefetch,
		restartApp,
	};
};

export { useAppRouter };
