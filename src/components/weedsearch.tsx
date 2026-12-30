import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

function WeedSearch() {
    const [search, setSearch] = useState('');
    const [weeds, setWeeds] = useState<any[]>([]);
    const [selectionWeed, setSelectedWeed] = useState<any>(null);

    useEffect(() => {
        async function searchWeeds() {
            const { data, error } = await supabase
                .from('weed_species')
                .select('*')
                .ilike('common_name', `%${search}%`)
                .limit(10);
            
            if (error) {
                console.log('Weed Search Error');
                return;
            }

            setWeeds(data || []);
        }

        searchWeeds();
    }, [search]);

    return (
        <div>
            <label>Search for a weed:</label>
            <input
                type="text"
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedWeed(null);
                }}
            />
            {weeds.map((weed) => (
                <div 
                key={weed.id}
                onClick={() => {
                    setSelectedWeed(weed);
                    setSearch(weed.common_name);
                }}
            >
                {weed.common_name}
                {' - '}
                {weed.scientific_name}
            </div>

        ))}

        {/* Display selected weed */}
        {selectedWeed && (
            <div>
                <h3>{selectedWeed.common_name}</h3>
                <h3>{selectedWeed.scientific_name}</h3>
            </div>
        )}

        </div>
    );
}

export default WeedSearch;