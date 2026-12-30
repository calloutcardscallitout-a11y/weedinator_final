import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">The Weedinator</Link>
            </div>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/report">Report Weeds</Link>
                <Link to="/weedmap">Locate Weeds</Link>
                <Link to="/volunteer">Volunteer</Link>
                <Link to="/contractor">Get paid to remove weeds</Link>
                <Link to="/requestweedremoval">Request Weed Removal</Link>
                <Link to="/messages">Messages</Link>
                <Link to="/triage">Priority Reports</Link>
                <Link to="/login">Login</Link>
            </div>
        </nav>
    )
}

export default Navbar;