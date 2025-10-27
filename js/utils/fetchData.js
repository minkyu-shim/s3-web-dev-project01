export const fetchData = async (url) => {
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                // "Content-Type": "application/json", // This header is not needed for a GET request as it has no body.
                "Accept": "application/json", // Use 'Accept' to tell the server you want a JSON response.

                // WARNING: SECURITY RISK
                // Never hardcode secrets like API keys in client-side code.
                // This 'my_key' should be used on a secure server, not here.
                "my_key": "my_super_secret_phrase"
            }
        });

        if (!response.ok) {
            // FIX: Added backticks (`) to create a valid template literal string.
            throw new Error(`HTTP error. status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        // This is good for debugging. In production, you might
        // want to send this to an error-logging service.
        console.error("Failed to fetch data:", error);

        // Re-throwing the error is good practice.
        // It allows the function that called fetchData() to also catch the error
        // and handle it (e.g., show a message to the user).
        throw error;
    }
}