import React from "react";

const Pagination = ({ currentPage, totalPage, onPageChange }) => {
  if (totalPage <= 1) return null;

  const pageNum = [];
  for (let i = 1; i <= totalPage; i++) {
    pageNum.push(i);
  }

  const goToprevious = () => onPageChange(currentPage - 1);
  const goToNext = () => onPageChange(currentPage + 1);

  const isfirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPage;

  // Classes shared by every button

  const baseBtn ="px-3 py-1.5 border border-gray-300 rounded-md bg-white cursor-pointer hover:bg-gray-100";


  const activeBtn = "!bg-blue-600 !text-white !border-blue-600 hover:!bg-blue-700";
  
  const disabledBtn = "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white";

  return (
    <div className="flex justify-center gap-1.5 mt-5">
      <button
        onClick={goToprevious}
        disabled={isfirstPage}
        className={`${baseBtn} ${disabledBtn}`}
      >
        Prev
      </button>

      {pageNum.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`${baseBtn} ${page === currentPage ? activeBtn : ""}`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={goToNext}
        disabled={isLastPage}
        className={`${baseBtn} ${disabledBtn}`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;