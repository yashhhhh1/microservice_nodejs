const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const amqp = require("amqplib");
const PORT = 3002;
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

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  userId: String,
  createAt: { type: Date, default: Date.now },
});

const Task = mongoose.model("Task", TaskSchema);

let channel, connection;
async function connectRabbitMQWithRetry(retries = 5, delay = 3000) {
  while (retries) {
    try {
      connection = await amqp.connect("amqp://rabbitmq:5672");
      channel = await connection.createChannel();
      await channel.assertQueue("task_created");
      console.log("Connected to RabbitMQ");
      return;
    } catch (error) {
      console.error("Failed to connect to RabbitMQ, retrying...", error);
      retries--;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

app.post("/tasks", async (req, res) => {
  const { title, description, userId } = req.body;
  try {
    const task = new Task({ title, description, userId });
    await task.save();
    const message = {
      taskId: task._id,
      title,
      description,
      userId,
    };
    
    if (!channel) {
      return res.status(500).send("RabbitMQ channel not established");
    }

    channel.sendToQueue("task_created", Buffer.from(JSON.stringify(message))); // Send message to RabbitMQ
    res.status(201).send(task);

  } catch (error) {
    console.error("Error creating task", error);
    res.status(500).send("Internal Server Error");
  }
});

app.get("/all-tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).send(tasks);
  } catch (error) {
    console.error("Error fetching tasks", error);
    res.status(500).send("Internal Server Error");
  }
});

app.get("/", (req, res) => {
  console.log("Task service is running");
});

app.listen(PORT, () => {
  console.log(`Task service listening on port ${PORT}`);
  connectRabbitMQWithRetry();
});
