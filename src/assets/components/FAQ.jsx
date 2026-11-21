import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';


function FAQ() {
    return (
        <section className="map">
            <MapContainer
                center={[50.4501, 30.5234]} // Coordinates of Kyiv
                zoom={13}   
                style={{ height: '400px', width: '100%' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={[50.4501, 30.5234]}>
                    <Popup>
                        Наш магазин знаходиться тут!
                    </Popup>
                </Marker>
            </MapContainer>
        </section>
        
    );
}
export default FAQ;