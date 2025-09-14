const amqp = require("amqplib");

let channel, connection;

const RABBITMQ_URL = "amqp://rabbitmq:5672";
//  use for the local testing

async function connectToRabbitMQ() {
  try {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();
    await channel.assertQueue("task_created");
    console.log("Notification Service is Listening to messages from RabbitMQ");

    channel.consume("task_created", (msg) => {
      if (msg) {
        const taskData = JSON.parse(msg.content.toString());
        console.log("New Task Created:", taskData.title);
        console.log("Task details:", taskData);
        channel.ack(msg);
      }
    });

  } catch (error) {
    console.error("Failed to connect to RabbitMQ, retrying in 5 seconds...", error);
    setTimeout(connectToRabbitMQ, 5000);
  }
}

connectToRabbitMQ();
