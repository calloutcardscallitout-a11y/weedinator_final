import { useState } from 'react';
import LocationSearch from '../components/LocationSearch';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function MapController({ location }: any) {
    const map = useMap();
    useEffect(() => {
        if (location) {
            map.flyTo(
                [location.latitude, location.longitude],
                16
            );
        }
    }, [location, map]);

    return null;
}

function RequestWeedRemoval() {
    const [selectedLocation, setSelectedLocation] = useState<any>(null);
    return (
        <div>
            <h1>Request Weed Removal</h1>
            <h2>Please note that you can only request weed removal on private land if you either own the land or have permission from the owner.</h2>
            <form onSubmit={ submitRequest }>

                <h3>Request Title: </h3>
                <input type="text" name="requestTitle" />
                <h3>Location: </h3>
                <p>If you are not willing to put your address on the location, select a town/city/suburb in the general location of the weed removal.</p>
                <MapContainer 
                    center={[-35.2809, 149.1300]}
                    zoom={12}
                    style={{height: '550px', width: '100%'}}

                >
                    <LocationSearch onSelect={setSelectedLocation} />
                    <MapController location={selectedLocation} />
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {setLocation.map((setLocation) => (

                    <Marker key={setLocation.id} position={[setLocation.latitude, setLocation.longitude]}>
                        <Popup>
                            {selectedLocation.address}
                    
                        </Popup>
                    </Marker>
                    ))}

                </MapContainer>
                <h3>Estimated Area Size: </h3>
                <input type="text" name="requestAreaSize" />
                <h3>Description: </h3>
                <input type="text" name="requestDescription" />

            </form>
            <button onClick={() => window.location.href = 'https://forms.gle/7k6g5v1x9Z8y4z3R9'}>Sign up to volunteer</button>
        </div>
    )
}

export default RequestWeedRemoval;