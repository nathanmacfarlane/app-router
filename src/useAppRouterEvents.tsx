import { useEffect, useRef } from 'react';

import { useCombinedEffect } from './useCombinedEffect';
import { useHistoryKey } from './useHistoryKey';
import { useLocationStore } from './useLocationStore';

type NavigationEventProps = {
	historyKey: string;
	pathname: string;
};

type UseAppRouterEventsOptions = {
	onNavigateEnd?: (_: NavigationEventProps) => void;
	onNavigateStart?: (
		_: { nextHistoryKey: string } & NavigationEventProps
	) => void;
};

const useAppRouterEvents = ({
	onNavigateEnd,
	onNavigateStart,
}: UseAppRouterEventsOptions) => {
	const pathname = useLocationStore((store) => store.pathname);
	const historyKey = useHistoryKey();
	const navigation = useLocationStore((store) => store.navigation);

	const historyKeyRef = useRef<string>(historyKey);
	const pathnameRef = useRef<string>(pathname);
	const navigationRef = useRef<{ event: string; nextId: string } | undefined>(
		navigation
	);

	useEffect(() => {
		historyKeyRef.current = historyKey;
	}, [historyKey]);

	useEffect(() => {
		navigationRef.current = navigation;
	}, [navigation]);

	useEffect(() => {
		pathnameRef.current = pathname;
	}, [pathname]);

	useEffect(() => {
		if (navigation && onNavigateStart) {
			onNavigateStart?.({
				historyKey: historyKeyRef.current,
				nextHistoryKey: navigation.nextId,
				pathname: pathnameRef.current,
			});
		}
	}, [navigation, onNavigateStart]);

	useCombinedEffect(historyKey, pathname, (hk, p) => {
		onNavigateEnd?.({ historyKey: hk, pathname: p });
	});
};

export { type NavigationEventProps, useAppRouterEvents };
