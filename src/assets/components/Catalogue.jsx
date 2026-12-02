import dresses from '../catalogue.json';
import Popup from './Popup';
import { useMemo, useState } from 'react';
import Filters from './Filters';
import Pagination from './Pagination';
import Calendar from './Calendar';
import Reviews from './Reviews';

const ITEMS_PER_PAGE = 10;
const REVIEWS_STORAGE_KEY = 'atelier-dress-reviews';

function readSavedReviews() {
    if (typeof window === 'undefined') return {};

    try {
        const saved = JSON.parse(window.localStorage.getItem(REVIEWS_STORAGE_KEY) || '{}');
        return Object.fromEntries(Object.entries(saved).map(([dressId, reviews]) => [
            dressId,
            Array.isArray(reviews) ? reviews.filter((review) => typeof review === 'string') : [],
        ]));
    } catch {
        return {};
    }
}

function isValidDateString(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split('-').map(Number);
    const parsed = new Date(year, month - 1, day);
    return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day;
}

function isAvailableOnDate(dress, date) {
    if (!date) return true;
    if (!isValidDateString(date)) return false;

    const bookedRanges = Array.isArray(dress.bookedRange) ? dress.bookedRange : [];
    return !bookedRanges.some(({ from, to } = {}) =>
        isValidDateString(from) && isValidDateString(to) && from <= date && date <= to
    );
}

function Catalogue({ category = 'all', currentPage = 1, setCurrentPage = () => {} }) {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedDress, setSelectedDress] = useState(null);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(1000);
    const [dressSize, setDressSize] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [availabilityDate, setAvailabilityDate] = useState('');
    const [sortedDresses, setSortedDresses] = useState(dresses);
    const [bookingByDress, setBookingByDress] = useState({});
    const [reviewsByDress, setReviewsByDress] = useState(readSavedReviews);
    const [storageError, setStorageError] = useState('');
    const [bookingError, setBookingError] = useState('');
    const booking = selectedDress ? (bookingByDress[selectedDress.id] || []) : [];
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('uk-UA');
    const filteredDresses = useMemo(() => sortedDresses.filter((dress) =>
        (category === 'all' || dress.category === category) &&
        dress.price >= minPrice &&
        dress.price <= maxPrice &&
        (dressSize === 'All' || (Array.isArray(dress.size)
            ? dress.size.includes(dressSize)
            : dress.size === dressSize)) &&
        isAvailableOnDate(dress, availabilityDate) &&
        [dress.title, dress.category, dress.category === 'wedding' ? 'весільна весільні' : 'вечірня вечірні', dress.color,
            ...(Array.isArray(dress.size) ? dress.size : [dress.size])]
            .filter(Boolean)
            .join(' ')
            .toLocaleLowerCase('uk-UA')
            .includes(normalizedSearch)
    ), [sortedDresses, category, minPrice, maxPrice, dressSize, availabilityDate, normalizedSearch]);
    const totalPages = Math.ceil(filteredDresses.length / ITEMS_PER_PAGE);
    const activePage = totalPages === 0 ? 1 : Math.min(currentPage, totalPages);
    const visibleDresses = useMemo(() => filteredDresses.slice(
        (activePage - 1) * ITEMS_PER_PAGE,
        activePage * ITEMS_PER_PAGE
    ), [filteredDresses, activePage]);

    function handleBookingDateChange(dates) {
        if (!selectedDress) return;
        setBookingError('');
        setBookingByDress((current) => ({ ...current, [selectedDress.id]: dates }));
    }

    function handleAddReview(review) {
        if (!selectedDress) return;

        const updatedReviews = {
            ...reviewsByDress,
            [selectedDress.id]: [...(reviewsByDress[selectedDress.id] || []), review],
        };
        setReviewsByDress(updatedReviews);

        try {
            window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updatedReviews));
            setStorageError('');
        } catch {
            setStorageError('Відгук додано до поточного перегляду, але браузер не зміг зберегти його для наступного візиту.');
        }
    }

    function handleBookNow() {
        if (!selectedDress || booking.length === 0) return;
        if (booking.some((date) => !(date instanceof Date) || Number.isNaN(date.getTime()))) {
            setBookingError('Не вдалося розпізнати вибрані дати. Оберіть їх у календарі ще раз.');
            return;
        }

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
        setBookingError('');
    }
    return (
        <section className="catalogue" id="catalogue">
            <h2>Каталог</h2>
            <Filters
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
                setDressSize={setDressSize}
                availabilityDate={availabilityDate}
                setAvailabilityDate={setAvailabilityDate}
                setSortedDresses={setSortedDresses}
                dresses={sortedDresses}
                onFiltersChange={() => setCurrentPage(1)}
            />
            <Pagination
                currentPage={activePage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
            <div className="products">
                {visibleDresses.map((dress) => (
                    <div key={dress.id} className="product" onClick={() => {
                        setSelectedDress(dress);
                        setStorageError('');
                        setBookingError('');
                        setIsPopupOpen(true);
                    }}>
                        <img src={dress.images[0].front} alt={dress.title} loading="lazy" />
                        <h3>{dress.title}</h3>
                        <p>{dress.category}</p>
                        <p>{dress.size}</p>
                        <p className="price">${dress.price.toFixed(2)}</p>
                    </div>
                ))}
                {filteredDresses.length === 0 && <p className="empty-results">За цими умовами суконь не знайдено.</p>}

            </div>
            <Pagination
                currentPage={activePage}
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
                            <Reviews
                                reviews={[
                                    ...(Array.isArray(selectedDress.review) ? selectedDress.review : []),
                                    ...(reviewsByDress[selectedDress.id] || []),
                                ]}
                                onAddReview={handleAddReview}
                            />
                            {storageError && <p className="form-error" role="alert">{storageError}</p>}
                            <p className="calendar">Доступна з: </p>
                            <Calendar bookedRange={selectedDress.bookedRange} selectedDate={booking} onSelectedDate={handleBookingDateChange} />
                            {bookingError && <p className="form-error" role="alert">{bookingError}</p>}
                            <button onClick={handleBookNow} className="cta-button" disabled={booking.length === 0}>Забронювати</button>

                        </>
                    )}
                </Popup>
            )}
        </section>
    );
}
export default Catalogue;
