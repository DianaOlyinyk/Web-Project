import dresses from '../catalogue.json';
import Popup from './Popup';
import { useState } from 'react';
import Filters from './Filters';
import Pagination from './Pagination';
import Calendar from './Calendar';

const ITEMS_PER_PAGE = 10;

function Catalogue() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedDress, setSelectedDress] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
     let [minPrice, setMinPrice] = useState(0);  
    let [maxPrice, setMaxPrice] = useState(1000);
    let [dressSize, setDressSize] = useState('All');
    let [sortedDresses, setSortedDresses] = useState(dresses);
    const [bookingByDress, setBookingByDress] = useState({});
    const booking = selectedDress ? (bookingByDress[selectedDress.id] || []) : [];
    const filteredDresses = sortedDresses.filter((dress) =>
        dress.price >= minPrice &&
        dress.price <= maxPrice &&
        (dressSize === 'All' || (Array.isArray(dress.size)
            ? dress.size.includes(dressSize)
            : dress.size === dressSize))
    );
    const totalPages = Math.ceil(filteredDresses.length / ITEMS_PER_PAGE);
    const visibleDresses = filteredDresses.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    function handleBookingDateChange(dates) {
        if (!selectedDress) return;
        setBookingByDress((current) => ({ ...current, [selectedDress.id]: dates }));
    }

    function handleBookNow() {
        if (!selectedDress || booking.length === 0) return;

        const newRanges = booking.map((date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const value = `${year}-${month}-${day}`;
            return { from: value, to: value };
        });
        const updatedDress = {
            ...selectedDress,
            bookedRange: [...(selectedDress.bookedRange || []), ...newRanges],
        };

        setSortedDresses((current) => current.map((dress) =>
            dress.id === updatedDress.id ? updatedDress : dress
        ));
        setSelectedDress(updatedDress);
        setBookingByDress((current) => ({ ...current, [updatedDress.id]: [] }));
    }
    return (
        <section className="catalogue" id="catalogue">
            <h2>Каталог</h2>
            <Filters
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
                setDressSize={setDressSize}
                setSortedDresses={setSortedDresses}
                dresses={dresses}
                onFiltersChange={() => setCurrentPage(1)}
            />
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
            <div className="products">
                {visibleDresses.map((dress) => (
                    <div key={dress.id} className="product" onClick={() => {
                        setSelectedDress(dress);
                        setIsPopupOpen(true);
                    }}>
                        <img src={dress.images[0].front} alt={dress.title} />
                        <h3>{dress.title}</h3>
                        <p>{dress.category}</p>
                        <p>{dress.size}</p>
                        <p className="price">${dress.price.toFixed(2)}</p>
                    </div>
                ))}
                {filteredDresses.length === 0 && <p className="empty-results">За цими умовами суконь не знайдено.</p>}

            </div>
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
            {isPopupOpen && (
                <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)}>
                    <h2>Деталі товару</h2>
                    {selectedDress && (
                        <>
                            <img src={selectedDress.images[0].front} alt={selectedDress.title} />
                            <h3>{selectedDress.title}</h3>
                           
                            <p>Категорія: {selectedDress.category}</p>
                            <p>Розмір: {selectedDress.size}</p>
                            <p className="price">Ціна: ${selectedDress.price.toFixed(2)}</p>
                            <p className="calendar">Доступна з: </p>
                            <Calendar bookedRange={selectedDress.bookedRange} selectedDate={booking} onSelectedDate={handleBookingDateChange} />
                            <button onClick={handleBookNow} className="cta-button" disabled={booking.length === 0}>Забронювати</button>

                        </>
                    )}
                </Popup>
            )}
        </section>
    );
}
export default Catalogue;
