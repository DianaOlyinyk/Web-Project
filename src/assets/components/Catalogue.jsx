import dresses from '../catalogue.json';
import Popup from './Popup';
import { useState } from 'react';
import Filters from './Filters';
import Pagination from './Pagination';
import Calendar from './Calendar';
function Catalogue() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedDress, setSelectedDress] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(12);

    return (
        <section className="catalogue">
            <h2>Каталог</h2>
            <Filters />
            <Pagination
                currentPage={currentPage}
                totalPages={Math.ceil(dresses.length / itemsPerPage)}
                onPageChange={setCurrentPage}
            />
            <div className="products">
                {dresses.map((dress) => (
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
                ))
                }

            </div>
            <Pagination/>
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
                            <Calendar />
                        </>
                    )}
                </Popup>
            )}
        </section>
    );
}
export default Catalogue;