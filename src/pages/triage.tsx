import { useState } from 'react';
import '../style.css';

function Triage() {
    return (
        <div>
            <h1>All reports of weed sightings listed by priority</h1>
            <table>
                <tbody>
                    <tr>
                        <th>Case ID</th>
                        <th>Priority</th>
                        <th>Location</th>
                        <th>Action Status</th>
                    </tr>
                </tbody>
            </table>
            
        </div>
    )
}

export default Triage;