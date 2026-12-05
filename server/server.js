import express from 'express';
import auth from './routes/authRoute.js';

const app = express()
const PORT = process.env.PORT;

app.use(express.json())

app.use('/api/auth', auth);

app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})