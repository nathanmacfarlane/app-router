import { useContext } from 'react';

import { RouterProviderContext } from './RouterContext';

const useParams = <T>() => {
	const { params } = useContext(RouterProviderContext);

	return params as T;
};

export { useParams };
