import cors from 'cors'
import express from 'express'
import { driver, startDriver } from './config/db.js'

const app = express()
const PORT = 3001

await startDriver()

app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500']
}))

app.use(express.json())

app.use((req,res,next)=>{
    console.log("thing done at " + Date.now())
    next()
})

app.post('/mailbox', async (req, res) => {
    const { name, message, recipient } = req.body
    console.log(`${message} sent to ${recipient} by ${name}`)
    res.json(`Mail sent, contents: ${message}`)
    const session = driver.session()
    try {
        await session.executeWrite(async tx => {
            const deletedFood = await tx.run(`
                MERGE(s:Person {name : $name})
                MERGE(r:Person {name : $recipient})
                MERGE(m:Message {contents : $message})
                MERGE(s)-[:SENT_FROM]->(m)-[:SENT_TO]->(r)
            `,
            {name, message, recipient}
            )
        })
    } finally {
        session.close()
    console.log(`${message} sent to ${recipient} by ${name}`)
    }
})


app.use((req,res,next)=> {
    const pageName = req.path
    res.status(404).send(`Page ${pageName} could not be found`)
})

app.listen(PORT, ()=> {
    console.log(`server is running on http://localhost:${PORT}`)
})