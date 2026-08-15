import app from './src/app.js'
import connectToDB from './src/db/db.js'
import { config } from 'dotenv'
config()


connectToDB();

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})