const express = require('express')
const morgan = require('morgan')
const session = require('express-session')

const app = express()
const port = process.env.PORT || 3000

require('./src/db/mongoose')

app.use(morgan('dev'))
app.use(express.json())

app.use(session({
    secret: 'yassineSecretKey',
    resave: false,
    saveUninitialized: false
}))

app.use('/api',require('./src/routes/userRouter'))

app.listen(port,()=>{
    console.log(`app listening on port ${port}`)
})









// const userRouter = require('./src/routes/userRouter')
// app.use(userRouter)
// app.listen(port,()=>{
//     console.log(`app listening on port ${port}`)
// })
