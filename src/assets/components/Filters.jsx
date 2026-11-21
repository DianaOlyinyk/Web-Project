function Filters() {
    return (
        <section className="filters">
            <h2>Фільтри</h2>
            <div className="filter-options">
                <label>
                    <input type="checkbox" />
                    В наявності
                </label>
                <label>
                    <input type="checkbox" />
                    Новинки
                </label>
                <label>
                    <input type="checkbox" />
                    Розпродаж
                </label>
            </div>
        </section>
    );
}

export default Filters;