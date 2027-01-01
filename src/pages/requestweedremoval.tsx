import { useState } from 'react';

function RequestWeedRemoval() {
    return (
        <div>
            <h1>Request Weed Removal</h1>
            <h2>Please note that you can only request weed removal on private land if you either own the land or have permission from the owner.</h2>
            <form onSubmit={ submitRequest }>
                
                <h3>Request Title: </h3>
                <input type="text" name="requestTitle" />
                <h3>Location: </h3>
                <p>If you are not willing to put your address on the location, select a town/city/suburb in the general location of the weed removal.</p>
                <input type="text" name="requestLocation" />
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