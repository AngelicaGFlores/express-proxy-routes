const express = require('express');
const axios = require('axios');


const express = require("express");
const PORT = 4000;

const app = express();

// ========= Middlewares ============
app.use((req, res, next) => {
	console.log(`Request: ${req.method} ${req.path}`);
	next();
});

// ============= Routes ===========
app.get("/", (req, res) => {
	res.send("Root Route!");
});

app.get('/api/comments',async (req,res)) => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments')

        if (!response.ok) {
            throw new Error('Error fetching comments');
    
        }

        res.json(data);

    } catch (error) {
        console.error(error.message);
        res.status(502).json({ error: "Error fetching comments" });
    }

})

app.listen(PORT, () => {
	console.log(`Server running on port: ${PORT}`);
});
