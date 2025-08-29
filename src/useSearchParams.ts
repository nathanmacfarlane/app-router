import { useContext } from 'react';

import { RouterProviderContext } from './RouterContext';

const useSearchParams = (): URLSearchParams => {
	const { searchParams } = useContext(RouterProviderContext);

	return searchParams;
};

export { useSearchParams };
