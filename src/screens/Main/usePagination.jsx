import { useCallback, useState } from 'react';

const usePagination = ({ fetchFunction, totalPages, initialPage }) => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const handleEndReached = useCallback(() => {
    if (currentPage < totalPages) {
      fetchFunction(currentPage);
      setCurrentPage((prevPage) => prevPage + 1);
    }
  }, [currentPage, fetchFunction, totalPages]);

  return { currentPage, handleEndReached };
};

export default usePagination;