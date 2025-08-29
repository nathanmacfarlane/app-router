import {
	type ReactNode,
	createContext,
	useEffect,
	useMemo,
	useRef,
} from 'react';

import type { NavigationEventProps } from './useAppRouterEvents';

import { useCombinedEffect } from './useCombinedEffect';
import { useHistoryKey } from './useHistoryKey';
import { useLocationStore } from './useLocationStore';

type RouterContextType = {
	back: () => void;
	navigate: (path: string) => void;
	params: object;
	prefetch: (route: string) => void;
	restartApp: () => void;
	searchParams: URLSearchParams;
};

const RouterProviderContext = createContext<RouterContextType>({
	back: () => {
		throw new Error('RouterProviderContext not provided');
	},
	navigate: () => {
		throw new Error('RouterProviderContext not provided');
	},
	params: {},
	prefetch: () => {
		throw new Error('RouterProviderContext not provided');
	},
	restartApp: () => {
		throw new Error('RouterProviderContext not provided');
	},
	searchParams: new URLSearchParams(),
});

type RouterProviderProps = {
	back: () => void;
	children: ReactNode;
	navigate: (path: string) => void;
	onNavigateEnd?: (_: NavigationEventProps) => void;
	onNavigateStart?: (
		_: { nextHistoryKey: string } & NavigationEventProps
	) => void;
	params: object;
	pathname: string;
	prefetch: (route: string) => void;
	restartApp: () => void;
	searchParams: URLSearchParams;
};

function RouterProvider({
	back,
	children,
	navigate,
	onNavigateEnd,
	onNavigateStart,
	params,
	pathname,
	prefetch,
	restartApp,
	searchParams,
}: RouterProviderProps) {
	const popKey = useLocationStore((store) => store.pop);
	const pushKey = useLocationStore((store) => store.push);
	const setPathname = useLocationStore((store) => store.setPathname);
	const navigation = useLocationStore((store) => store.navigation);
	const setNavigation = useLocationStore((store) => store.setNavigation);
	const historyKey = useHistoryKey();

	const hasNavigated = useRef(false);
	const historyKeyRef = useRef<string>(historyKey);
	const pathnameRef = useRef<string>(pathname);

	useEffect(() => {
		historyKeyRef.current = historyKey;
	}, [historyKey]);

	useEffect(() => {
		if (pathname !== pathnameRef.current) {
			hasNavigated.current = true;
		}
		pathnameRef.current = pathname;
	}, [pathname]);

	const value = useMemo(
		() => ({
			back,
			navigate,
			params,
			prefetch,
			restartApp,
			searchParams,
		}),
		[restartApp, navigate, back, prefetch, params, searchParams]
	);

	useEffect(() => setPathname(pathname), [pathname, setPathname]);

	useEffect(() => {
		if (navigation?.event === 'back') {
			popKey();
			back();
		} else if (navigation?.event === 'restartApp') {
			restartApp();
		} else if (navigation) {
			pushKey(navigation.nextId);
			navigate(navigation.event);
		}
		setNavigation(undefined);
	}, [back, navigate, navigation, popKey, pushKey, restartApp, setNavigation]);

	useCombinedEffect(historyKey, pathname, (hk, p) => {
		if (!hasNavigated.current) {
			return;
		}
		onNavigateEnd?.({ historyKey: hk, pathname: p });
	});

	useEffect(() => {
		if (navigation && onNavigateStart) {
			onNavigateStart?.({
				historyKey: historyKeyRef.current,
				nextHistoryKey: navigation.nextId,
				pathname: pathnameRef.current,
			});
		}
	}, [navigation, onNavigateStart]);

	return (
		<RouterProviderContext.Provider value={value}>
			{children}
		</RouterProviderContext.Provider>
	);
}

export {
	type RouterContextType,
	RouterProvider,
	RouterProviderContext,
	type RouterProviderProps,
};
