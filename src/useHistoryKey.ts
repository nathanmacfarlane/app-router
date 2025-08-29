import { useEffect, useState } from 'react';

import { useLocationStore } from './useLocationStore';

const useHistoryKey = () => {
	const keys = useLocationStore((store) => store.keys);

	const [historyKey, setHistoryKey] = useState(keys[keys.length - 1]);

	useEffect(() => {
		setHistoryKey(keys[keys.length - 1]);
	}, [keys]);

	if (!historyKey) {
		throw new Error('No history key found');
	}

	return historyKey;
};

export { useHistoryKey };
