import express from 'express';
import emailRoute from './routes/emailRoute.js';
import path from 'path';
import.meta.dirname

const app = express()
const PORT = process.env.PORT || 8000;

// Serve the built React app
app.use(express.static(path.join(import.meta.dirname, '..', 'client', 'dist')));
app.use(express.json())

app.use('/api/emails', emailRoute);

// Only reachable from this computer
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});