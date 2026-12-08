// Sends a POST request with a JSON body and returns the JSON response.
// Throws an Error with the server's message if the request fails.
async function postJson(url, body) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong, please try again');
    }

    return data;
}

// Logs in and returns the top senders
export function scan(userDetails) {
    return postJson('/api/emails/scan', userDetails);
}

// Moves every email from the given senders to the Bin
export function deleteSenders(email, password, addresses) {
    return postJson('/api/emails/trash', { email, password, addresses });
}