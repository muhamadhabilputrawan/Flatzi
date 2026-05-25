import { Pagination } from "flowbite-react";
// import { useState } from "react";

export default function PaginationComponent({currentPage,onPageChange}){

    return(
    <div className="flex overflow-x-auto sm:justify-center">
      <Pagination
        layout="pagination"
        currentPage={currentPage}
        totalPages={1000}
        onPageChange={onPageChange}
        previousLabel="Go back"
        nextLabel="Go forward"
        showIcons
      />
    </div>
    )
}