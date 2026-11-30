import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const kyiv = [50.4501, 30.5234];

function FAQ() {
    return (
        <section className="contacts" id="contacts">
            <div className="contacts-heading">
                <span className="eyebrow">Будемо раді знайомству</span>
                <h2>Завітайте до Atelier</h2>
                <p>Завітайте на примірку або зателефонуйте нам — допоможемо знайти сукню для вашої особливої події.</p>
            </div>
            <div className="contacts-layout">
                <address className="contacts-card">
                    <h3>Контакти</h3>
                    <p><span>Адреса</span>Київ, вул. Хрещатик, 22</p>
                    <p><span>Телефон</span><a href="tel:+380441234567">+38 (044) 123-45-67</a></p>
                    <p><span>Години роботи</span>Пн–Сб, 10:00–19:00</p>
                    <a className="contacts-directions" href="https://www.openstreetmap.org/?mlat=50.4501&mlon=30.5234#map=16/50.4501/30.5234" target="_blank" rel="noreferrer">
                        Відкрити маршрут ↗
                    </a>
                </address>
                <div className="contacts-map" aria-label="Карта розташування салону в Києві">
                    <MapContainer center={kyiv} zoom={15} scrollWheelZoom={false}>
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        />
                        <Marker position={kyiv}>
                            <Popup>Atelier — салон оренди суконь, Київ</Popup>
                        </Marker>
                    </MapContainer>
                </div>
            </div>
        </section>
    );
}

export default FAQ;
