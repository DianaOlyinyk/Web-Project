function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
>
                &laquo; Попередня
            </button>
            <span>
                Сторінка {currentPage} з {totalPages}
            </span>
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                Наступна &raquo;
            </button>
        </div>
    )
}

export default Pagination