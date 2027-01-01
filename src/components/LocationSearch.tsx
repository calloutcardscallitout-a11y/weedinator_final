import { useState, useEffect } from 'react';

function LocationSearch({ onSelect }: any) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<any[]>([]);

    async function searchLocation(value: string) {
        setQuery(value);
        if (value.length < 3) {
            setSuggestions([]);
            return;
        }

        const response = await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(value)}&filter=countrycode:au&limit=5&apiKey=${import.meta.env.VITE_GEOAPIFY_API_KEY}`
        );

        const data = await response.json();

        setSuggestions(data.results);
    }

    function selectLocation(place: any) {
        onSelect({
            address: place.formatted,
            latitude: place.lat,
            longitude: place.lon
        });

        setQuery(place.formatted);
        setSuggestions([]);
    }

    return (
        <div className="location-search">
            <input
                value={query}
                onChange={(e) => searchLocation(e.target.value)}
                placeholder="Search for a location... "
            />

            {suggestions.map((place, index) => (
                <div
                    key={index}
                    onClick={() => selectLocation(place)}
                >
                    {place.formatted}
                </div>
            ))}

        </div>
    );
}

export default LocationSearch;