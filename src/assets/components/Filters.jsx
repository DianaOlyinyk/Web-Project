import { useState } from 'react';

function Filters({
    searchTerm,
    setSearchTerm,
    setMinPrice,
    setMaxPrice,
    setDressSize,
    setAvailabilityDate,
    availabilityDate,
    setSortedDresses,
    dresses,
    onFiltersChange,
}) {
    const [minInput, setMinInput] = useState('0');
    const [maxInput, setMaxInput] = useState('1000');
    const [priceError, setPriceError] = useState('');

    function applyPriceRange(nextMin, nextMax) {
        const min = nextMin.trim() === '' ? 0 : Number(nextMin);
        const max = nextMax.trim() === '' ? Number.POSITIVE_INFINITY : Number(nextMax);

        if (!Number.isFinite(min) || min < 0 || Number.isNaN(max) || max < 0) {
            setPriceError('Введіть невід’ємні числові значення ціни.');
            return;
        }
        if (min >= max) {
            setPriceError('Мінімальна ціна має бути меншою за максимальну.');
            return;
        }

        setPriceError('');
        setMinPrice(min);
        setMaxPrice(max);
        onFiltersChange?.();
    }

    function handleMinPriceChange(event) {
        const value = event.target.value;
        setMinInput(value);
        applyPriceRange(value, maxInput);
    }

    function handleMaxPriceChange(event) {
        const value = event.target.value;
        setMaxInput(value);
        applyPriceRange(minInput, value);
    }

    function handleSortChange(event) {
        const sortBy = event.target.value;
        const sizeOrder = ['XS', 'S', 'M', 'L'];
        const sorted = [...dresses].sort((a, b) => {
            if (sortBy === 'price-asc') return a.price - b.price;
            if (sortBy === 'price-desc') return b.price - a.price;
            const aSize = Array.isArray(a.size) ? a.size[0] : a.size;
            const bSize = Array.isArray(b.size) ? b.size[0] : b.size;
            const sizeDifference = sizeOrder.indexOf(aSize) - sizeOrder.indexOf(bSize);
            return sortBy === 'size-desc' ? -sizeDifference : sizeDifference;
        });

        setSortedDresses(sorted);
        onFiltersChange?.();
    }

    return (
        <section className="filters" aria-label="Пошук і фільтри каталогу">
            <h2>Пошук і фільтри</h2>
            <div className="filter-options">
                <label className="filter-field filter-search">
                    Пошук суконь
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(event) => {
                            setSearchTerm(event.target.value);
                            onFiltersChange?.();
                        }}
                        placeholder="Назва, колір, категорія, розмір"
                    />
                </label>

                <label className="filter-field">
                    Розмір
                    <select onChange={(event) => {
                        setDressSize(event.target.value);
                        onFiltersChange?.();
                    }}>
                        <option value="All">Всі</option>
                        <option value="XS">XS</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                    </select>
                </label>

                <fieldset className="filter-field price-filter" aria-describedby="price-filter-error">
                    <legend>Ціна</legend>
                    <label>
                        від
                        <input
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={minInput}
                            onChange={handleMinPriceChange}
                            aria-label="Мінімальна ціна"
                            aria-invalid={Boolean(priceError)}
                        />
                    </label>
                    <label>
                        до
                        <input
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={maxInput}
                            onChange={handleMaxPriceChange}
                            aria-label="Максимальна ціна"
                            aria-invalid={Boolean(priceError)}
                        />
                    </label>
                    {priceError && <span className="filter-error" id="price-filter-error" role="alert">{priceError}</span>}
                </fieldset>

                <label className="filter-field">
                    Вільні на дату
                    <input
                        type="date"
                        value={availabilityDate}
                        onChange={(event) => {
                            setAvailabilityDate(event.target.value);
                            onFiltersChange?.();
                        }}
                    />
                </label>

                <label className="filter-field">
                    Сортувати за
                    <select onChange={handleSortChange} defaultValue="price-asc">
                        <option value="price-asc">Ціна: від низької до високої</option>
                        <option value="price-desc">Ціна: від високої до низької</option>
                        <option value="size-asc">Розмір: від XS до L</option>
                        <option value="size-desc">Розмір: від L до XS</option>
                    </select>
                </label>
            </div>
        </section>
    );
}

export default Filters;
