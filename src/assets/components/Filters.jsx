function Filters() {
    return (
        <section className="filters">
            <h2>Фільтри</h2>
            <div className="filter-options">
                <label>
                    <input type="checkbox" />
                    В наявності
                </label>
                
                <label> Розмір
                    <select>
                        <option value="XS">XS</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                    </select>
                </label>
                <label> Ціна
                    <input type="number" placeholder="Min" />
                    <input type="number" placeholder="Max" />
                </label>
            </div>
        </section>
    );
}

export default Filters;