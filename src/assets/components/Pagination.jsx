function Pagination({ currentPage, totalPages, onPageChange }) {
    if (!totalPages || totalPages <= 1) return null;

    return (
        <nav className="pagination" aria-label="Сторінки каталогу">
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Попередня сторінка"
            >
                &laquo; Попередня
            </button>
            <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button
                        key={page}
                        type="button"
                        className={page === currentPage ? 'is-current' : ''}
                        onClick={() => onPageChange(page)}
                        aria-label={`Сторінка ${page}`}
                        aria-current={page === currentPage ? 'page' : undefined}
                    >
                        {page}
                    </button>
                ))}
            </div>
            <span>Сторінка {currentPage} з {totalPages}</span>
            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                aria-label="Наступна сторінка"
            >
                Наступна &raquo;
            </button>
        </nav>
    );
}

export default Pagination;
