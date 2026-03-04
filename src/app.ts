import express from "express"
import { router } from './routes/product-route'
import { routerOrder } from './routes/order-route'

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/api/v1", router)
app.use("/api/v2", routerOrder)

app.listen(PORT, () => {
    console.log('server is running')
})