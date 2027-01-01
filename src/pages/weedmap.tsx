import {useState, useEffect} from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import LocationSearch from '../components/LocationSearch';


import { supabase } from '../supabase';


function WeedMap() {
    const [reports, setReports] = useState<any[]>([]);

    useEffect(() => {
        async function fetchReports() {
            const { data, error } = await supabase
                .from('weed_reports')
                .select('*');
            if (error) {
                console.error('Error occured when fetching reports', error);
                return;
            }

            setReports(data || []);
        }
        fetchReports();

    }, []);

    return (
        <div>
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

                {reports.map((report) => (

                <Marker key={report.id} position={[report.latitude, report.longitude]}>
                    <Popup>
                        {selectedLocation.address}
                        <h3>{report.weedType}</h3>
                        <p><strong>Area Size:</strong> {report.area}</p>
                        <p><strong>Danger:</strong> {report.danger}</p>
                        <p><strong>Priority:</strong> {report.priority} </p>
                        <p><strong>Status:</strong> {report.status}</p>
                        <p>{report.notes}</p>
                    </Popup>
                </Marker>
                ))}

            </MapContainer>
            <p>Total weed reports: {reports.length}</p>
        </div>
    )
}
export default WeedMap;
