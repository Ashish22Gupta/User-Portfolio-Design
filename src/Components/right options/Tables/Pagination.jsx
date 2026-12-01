import React from 'react';

const btn =
  'px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white transition-colors ' +
  'enabled:hover:bg-gray-50 enabled:active:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed';

const Pagination = ({ page, pageSize, total, noun = 'results', onPageChange }) => {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="text-sm text-gray-500">
        Showing <span className="font-medium">{from}</span> to <span className="font-medium">{to}</span> of{' '}
        <span className="font-medium">{total}</span> {noun}
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className={btn} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </button>
        <span className="text-sm text-gray-500 px-1">
          {page} / {pageCount}
        </span>
        <button type="button" className={btn} disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
