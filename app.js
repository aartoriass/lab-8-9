const express = require("express");
const mongoose = require("mongoose");

const courseRoutes = require("./routes/courseRoutes");

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb+srv://mohamedeissa200555_db_user:bh9W9jfMOgiC4RXW@cluster0.fcide1q.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Use routes
app.use("/courses", courseRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
