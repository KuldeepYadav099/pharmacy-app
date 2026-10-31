import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import medRouter from "./routes/medRoute.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"


//app config
const app = express()

//middleware
app.use(express.json())
app.use(cors())

//db connection
connectDB();

//api endpoints
app.use("/api/med",medRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

app.get("/",(req,res)=>{
    res.send("API Working")
})

const port = process.env.PORT || 4000

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server Started on http://localhost:${port}`)
  })
}

export default app
// mongodb+srv://<db_username>:uS8eTGTCk50K3ZAn@cluster0.0hoiq4y.mongodb.net/?