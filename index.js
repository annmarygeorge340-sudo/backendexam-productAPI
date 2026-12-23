require('dotenv').config()
require('./config/db')

const express = require('express')
const cors = require('cors')
const routes = require('./routes/AllRoutes')

//create server using express
const server = express()

server.use(cors())
server.use(express.json())

server.use(routes)

//set port number
const PORT=3000 


//to start server
server.listen(PORT, () => {
  console.log("PRODUCT MANAGEMENT SERVER started")
})