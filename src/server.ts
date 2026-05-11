import createApp from "./app.js"

const app = createApp()
const port = process.env.PORT

app.listen(port, () => {
    console.log(`Porta: ${port}`)
})