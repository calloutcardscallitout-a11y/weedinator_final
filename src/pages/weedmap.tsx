import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Report from './report';


function WeedMap() {
    return (
        <div>
            <MapContainer 
                center={[-35.2809, 149.1300]}
                zoom={12}
                style={{height: '550px', width: '100%'}}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker key={report.id} position={[report.latitude, report.longitude]}>
                    <Popup>
                        <h3>{report.weedType}</h3>
                        <p><strong>Area Size:</strong> {report.area}</p>
                        <p><strong>Danger:</strong> {report.danger}</p>
                        <p><strong>Priority:</strong> {report.priority} </p>
                        <p><strong>Status:</strong> {report.status}</p>
                        <p>{report.notes}</p>
                    </Popup>
                </Marker>


            </MapContainer>
            <p>Total weed reports: {reports.length}</p>
        </div>
    )
}
export default WeedMap;
