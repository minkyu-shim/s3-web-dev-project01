// js/utils/putData.js

export const putData = async (url, usersData) => {
    console.log("Sending data...", url, usersData);

    try {
        const updateUrl = `${url}/${usersData.id}`;
        console.log("Update URL:", updateUrl);

        const response = await fetch(updateUrl, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                my_key: "my_super_secret_phrase",
            },
            body: JSON.stringify(usersData),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error in putData:", error);
        throw error;
    }
};