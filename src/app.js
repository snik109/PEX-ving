require('dotenv').config({ path: "../.env" }); // put JWT_SECRET=Secret i en .env fil
const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/v1.0.0/', require('./v1.0.0/routes/router'));

app.listen(3872, () => {
    console.log('Server is running on port 3872');
})