const products = require('./products')
const express = require('express')

const ConnectSchema = require('./dbs')

const app = express()
const register=require('./routes/routes')

const cors = require('cors')
require('dotenv').config()
const port = process.env.PORT || 4000

app.use(express.json())

app.use(cors())

app.use('/api', register)

app.get('/', (req, res) => {
 res.send("Welcome to our online store API")
})

app.get('/products', async(req, res) => {
    res.send(products);
});


ConnectSchema();

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).send("Something went wrong")
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
    })