import { useCallback, useEffect, useRef } from 'react';

const useCombinedEffect = <T1, T2>(
	var1: T1,
	var2: T2,
	onBothChanged: (var1: T1, var2: T2) => void
) => {
	const var1Changed = useRef<boolean>(false);
	const var2Changed = useRef<boolean>(false);

	// Memoize the callback to prevent unnecessary re-renders
	const memoizedOnBothChanged = useCallback(onBothChanged, [onBothChanged]);

	useEffect(() => {
		var1Changed.current = true;
	}, [var1]);

	useEffect(() => {
		var2Changed.current = true;
	}, [var2]);

	useEffect(() => {
		if (var1Changed.current && var2Changed.current) {
			memoizedOnBothChanged?.(var1, var2);
			var1Changed.current = false;
			var2Changed.current = false;
		}
	}, [memoizedOnBothChanged, var1, var2]);
};

export { useCombinedEffect };
