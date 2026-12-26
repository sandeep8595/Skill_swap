require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')

connectDB()

app.get("/", (req, res) => {
  res.send("SkillSwap Backend is running!");
});

app.listen(process.env.PORT, () => {
    console.log("Server running port on 3000")
})