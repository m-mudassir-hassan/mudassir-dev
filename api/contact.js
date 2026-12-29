module.exports = async function handler(req, res) {
    // 1. Allow only form submissions
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    // 2. Get the form data
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        // 3. Send it to Supabase
        const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/messages`, {
            method: "POST",
            headers: {
                apikey: process.env.SUPABASE_SECRET_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, message }),
        });

        // 4. Check the result
        if (!response.ok) {
            console.error(await response.text());
            return res.status(500).json({ error: "Could not save message" });
        }

        return res.status(201).json({ success: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Server error" });
    }
};