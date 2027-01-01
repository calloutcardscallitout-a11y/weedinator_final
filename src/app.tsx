import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/navbar';
import Home from './pages/home';
import Report from './pages/report';
import WeedMap from './pages/weedmap';
import Volunteer from './pages/volunteer';
import Contractor from './pages/contractor';
import RequestWeedRemoval from './pages/requestweedremoval';
import PriorityReports from './pages/triage';
import Login from './pages/login';
import FindWeedRemoval from './pages/weedremovingjobs';
import Messages from './pages/messages';

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/report" element={<Report />} />
                <Route path="/weedmap" element={<WeedMap />} />
                <Route path="/volunteer" element={<Volunteer />} />
                <Route path="/contractor" element={<Contractor />} />
                <Route path="/requestweedremoval" element={<RequestWeedRemoval />} />
                <Route path="/weedremovingjobs" element={<FindWeedRemoval />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/triage" element={<PriorityReports />} />
                <Route path="/login" element={<Login />} />
            </Routes>
        
        </BrowserRouter>
    );
}

export default App;