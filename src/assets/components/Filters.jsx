

function Filters({setMinPrice, setMaxPrice, setDressSize, setSortedDresses, dresses, onFiltersChange}) {
    function handleMinPriceChange(event) {
        const value = parseFloat(event.target.value);
        setMinPrice(value);
        onFiltersChange?.();
    }
    function handleMaxPriceChange(event) {
        const value = parseFloat(event.target.value);
        setMaxPrice(value);
        onFiltersChange?.();
    }
    return (
        <section className="filters">
            <h2>Фільтри</h2>
            <div className="filter-options">
                <label>
                    <input type="checkbox" />
                    В наявності
                </label>
                
                <label> Розмір
                    <select onChange={(event) => { setDressSize(event.target.value); onFiltersChange?.(); }}>
                        <option value="All">Всі</option>
                        <option value="XS">XS</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                    </select>
                </label>
                <label> Ціна
                    <input onChange={handleMinPriceChange} type="number" id="min-price" min="0" max="1000" placeholder="Min" />
                    <input onChange={handleMaxPriceChange} type="number" id="max-price" min="0" max="1000" placeholder="Max" />
                </label>

                <label>
                    Сортувати за
                    <select onChange={(event) => {
                        const value = event.target.value;
                        onFiltersChange?.();
                        setSortedDresses([...dresses].sort((a, b) => {
                            if (value === 'price-asc') {
                                return a.price - b.price;
                            } else if (value === 'price-desc') {
                                return b.price - a.price;
                            }else if (value === 'size-asc') {
                                const sizeOrder = ['XS', 'S', 'M', 'L'];
                                const aSize = Array.isArray(a.size) ? a.size[0] : a.size;
                                const bSize = Array.isArray(b.size) ? b.size[0] : b.size;
                                return sizeOrder.indexOf(aSize) - sizeOrder.indexOf(bSize);
                            } else if (value === 'size-desc') {
                                const sizeOrder = ['XS', 'S', 'M', 'L'];
                                const aSize = Array.isArray(a.size) ? a.size[0] : a.size;
                                const bSize = Array.isArray(b.size) ? b.size[0] : b.size;
                                return sizeOrder.indexOf(bSize) - sizeOrder.indexOf(aSize);
                            }
                        }));
                        
                    }}>
                        <option value="price-asc">Ціна: від низької до високої</option>
                        <option value="price-desc">Ціна: від високої до низької</option>
                        <option value="size-asc">Розмір: від XS до L</option>
                        <option value="size-desc">Розмір: від L до XS</option>
                    </select>
                </label>
                <label>
                </label>
            </div>
        </section>
    );
}

export default Filters;
