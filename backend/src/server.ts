import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './config/db'
import userRoutes from'./routes/userRoutes'
import categoryRoutes from './routes/categoryRoute'
import productRoutes from './routes/productRoute'
import orderRoutes from './routes/orderRoute'
import dashboardRoutes from'./routes/dashboardRoute'
import { errorHanlder } from './middleware/errorHandler'

dotenv.config()
connectDb();


const app=express()

app.use(cors())
app.use(express.json())


app.use("/api/users",userRoutes)
app.use("/api/categories",categoryRoutes)
app.use("/api/products",productRoutes)
app.use("/api/orders",orderRoutes)
app.use("/api/dashboard",dashboardRoutes)

app.use(errorHanlder)
const PORT=process.env.PORT ||5000

app.listen(PORT,()=>console.log('Server running on PORT 5000'))