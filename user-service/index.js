const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const PORT  = 3001;
const app = express();

app.use(bodyParser.json());

mongoose
  .connect("mongodb://mongo:27017/userdb")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const User = mongoose.model("User", userSchema);

app.post("/users", async (req, res) => {
  const { name, email } = req.body;
  try {
    const user = new User({ name, email });
    await user.save();
    res.status(201).send(user);
  } catch (error) {
    console.error("Error creating user", error);
    res.status(500).send("Internal Server Error");
  }
});

app.get("/all-users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (error) {
    console.error("Error fetching users", error);
    res.status(500).send("Internal Server Error");
  }
});

app.get("/", (req, res) => {
  console.log("User service is running");
});

app.listen(PORT, () => {
  console.log(`User service listening on port ${PORT}`);
});
