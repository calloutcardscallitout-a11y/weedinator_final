import { useState } from 'react';
import { type FormEvent } from 'react';
import { supabase } from '../supabase';
function Report() {
    async function submitReport(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const location = formData.get('location') as string;
        const description = formData.get('description') as string;
        const priority = formData.get('priority') as string;

        const { data } = await supabase
            .from('reports')
            .insert([{ location: location, description: description, priority:priority 

            }]);
    }
    return (
        <div>
            <h1>Report a weed spotting on public land</h1>
            <h2>Please fill out the form below to document a weed sighting</h2>
            <form onSubmit={ submitReport }>
                <h3>Type of weed:</h3>
                <input type="text" name="weedType" />
                <h3>Location:</h3>
                <input type="text" name="location" />
                <h3>Estimated Area size</h3>
                <input type="text" name="location" />
                <button type="submit">Submit Report</button>
            </form>
            <button
                type="button"
                    onClick={() => {
                        navigator.geolocation.getCurrentPosition((position) => {
                            console.log(position.coords.latitude, position.coords.longitude);
                        });
                    }}
            >
            Use My Location
            </button>
        </div>
    )
}

export default Report;