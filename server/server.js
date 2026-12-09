import express from 'express';
import emailRoute from './routes/emailRoute.js';

const app = express()
const PORT = process.env.PORT;

app.use(express.json())

app.use('/api/emails', emailRoute);

app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})