import express from 'express';

const app = express()
const PORT = process.env.PORT;

app.use(express.json())

app.post('/api/test', (req, res) => {
    try{
        const userDetails = req.body;
        console.log(userDetails)
        res.status(200).json({message: 'Success!'})
    }catch(e){
        res.status(400 || 500).json({message: e.message})
    }
})

app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})