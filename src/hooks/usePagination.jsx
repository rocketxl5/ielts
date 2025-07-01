import { useState } from 'react';

export const usePagination = ({
  namespace = '',
  key = 'cards',
  initialPage = 1,
  translate,
}) => {
  const getData = (page) => translate(`${namespace}.page${page}`);

  const [data, setData] = useState(() => getData(initialPage) || { [key]: [] });
  const [page, setPage] = useState(initialPage);

  const loadMore = () => {
    const nextPage = page + 1;
    const nextData = getData(nextPage);

    if (nextData) {
      setData(prev => ({
        ...nextData,
        [key]: [...(prev[key] || []), ...(nextData[key] || [])],
      }));
      setPage(nextPage);
    }
  };

  const hasMore = Boolean(getData(page + 1));

  return {
    data,
    loadMore,
    hasMore,
    page,
  };
};
