import cors from 'cors'
import express from 'express'
import { connectDB } from './config/db.js'
import { Person } from './models/Person.js'

const app = express()
const PORT = 3001

await connectDB()

app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
}))

app.use(express.json())

app.use((req,res,next)=>{
    console.log("thing done at " + Date.now())
    next()
})

// app.post('/form', (req, res) => {
//     console.log(req.body)
//     const {name, message} = req.body
//     res.json(`Form received ${name} ${message}`)
// })

// Save data in mongoDB
app.post('/person', async (req, res) => {
    console.log(`Data sent ${JSON.stringify(req.body, null, 2)}`)
    const {name, age, email} = req.body
    const newPerson = new Person({
        name,
        age,
        email
    })
    await newPerson.save()
    console.log(newPerson)
    res.json(`Form received name: ${name}, age: ${age}, email: ${email}`)
})

// Update data in mongoDB
app.put('/person', async (req, res) => {
    console.log(`Data sent ${JSON.stringify(req.body, null, 2)}`)
    const { name, age, email } = req.body

    const personData = await Person.find({name, age, email})

    console.log(`Person found ${JSON.stringify(personData, null, 2)}`)
    res.json(`Database received name: ${name}, age: ${age}, email: ${email}`)
})

app.get('/truth', (req, res) => {
    res.send('OWEN IS GAY')
})

app.get('/test/:name/:id', (req,res) => {
    const {name, id} = req.params
    if(!/^uid\d{5}$/.test(id)) {
        return res.status(400).json({error: 'ID must be exactly 5 digits'})
    }

    res.json({
        id,
        name
    })
})

app.post('/mailbox', (req, res) => {
    const { name, message } = req.body
    console.log(`${message} sent by ${name}`)
    res.json(`Mail sent, contents: ${message}`)
})

// app.get('/user/:username', (req, res) => {
//     const username = req.params.username;
//     res.render('index', {username})
// })

// app.get('/search', (req, res)=>{
//     const keyword = req.query.keyword;
//     res.send(`searching for ${keyword}`)
// })


app.use((req,res,next)=> {
    const pageName = req.path
    res.status(404).send(`Page ${pageName} could not be found`)
})

app.listen(PORT, ()=> {
    console.log(`server is running on http://localhost:${PORT}`)
})