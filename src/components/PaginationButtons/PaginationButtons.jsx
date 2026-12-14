import React from 'react';

import './PaginationButtons.css'

const PaginationButtons = ({currentPage, onClick, totalPages}) => {

    const startPage = Math.max(
        1,
        Math.min(currentPage - 1, totalPages - 2)
    )

    const pages = [
        startPage, 
        startPage + 1,
        startPage + 2
    ]

    return ( 
        <div className="pagination-buttons">
            <i 
               className="fa-solid fa-angles-left"
               onClick={() => onClick(1)}
            ></i>
            <i 
                className="fa-solid fa-angle-left"
                onClick={() => onClick(currentPage == 1? 1 : currentPage - 1)}    
            >
            </i>
            {
                pages.map((page) => (
                    <button
                        key={page}
                        className={currentPage === page? "Active" : ""}
                        onClick={() => onClick(page)}
                    >
                        {page}
                    </button>
                ))
            }
            <i 
                className="fa-solid fa-angle-right"
                onClick={() => onClick(currentPage >= totalPages? totalPages : currentPage + 1)}    
            >
            </i>
            <i 
               className="fa-solid fa-angles-right"
               onClick={() => onClick(totalPages)}
            ></i>
        </div>
    )
}
 
export default PaginationButtons;