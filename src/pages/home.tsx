import { useState } from 'react';
import '../style.css';

function Home() {
    return (
        <div className="bg">
        <div className="hero-section">
            <h1>The Weedinator</h1>
            <h2>Report weeds, get volunteers or contrators to clear up the weeds on your property, or volunteer or contract yourself</h2>

            <img
                src="/assets/stbanner.png"
                alt="banner-image"
                className="banner-image"
            />
        </div>
        </div>
    )
}

export default Home;