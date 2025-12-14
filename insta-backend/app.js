const express  = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


app.use(cors());
app.use(express.json());


//Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("DB connection error:", err));

//requiring routes
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const followRoutes = require("./routes/followRoutes");
const postRoutes = require("./routes/postRoutes");
const feedRoutes = require("./routes/feedRoutes");



app.get("/", (req, res) => {
  res.send("Hi, I am insta Server");
});
 

//using routes
app.use("/api/auth", authRoutes);
app.use("/api", testRoutes);
app.use("/api", followRoutes);
app.use("/api", postRoutes);
app.use("/api", feedRoutes);


const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
});