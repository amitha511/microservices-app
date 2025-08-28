const express = require("express");
const bodyParser = require("body-parser");
const { randomBytes } = require("crypto");
const cors = require("cors");
const axios = require("axios");

const app = express();
const port = 4000;
const portEventBus = 4005;
app.use(cors());
app.use(bodyParser.json());

const posts = {};

//when a posts is requested
app.get("/posts", (req, res) => {
  res.send(posts);
});

//when a post is created
app.post("/posts/create", async (req, res) => {
  const id = randomBytes(4).toString("hex");
  const { title } = req.body;
  posts[id] = { id, title };
  sendEvent("PostCreated", { id, title });
  res.status(201).send({ id, message: "Post created successfully" });
});

app.post("/events", (req, res) => {
  console.log("post Event received:", req.body.type);
  res.send({ status: "OK" });
});

app.listen(port, () => {
  console.log(
    `Posts service is running on port!! http://posts-clusterip-srv:${port} && http://posts-srv:${port}`
  );
});

const sendEvent = async (type, data) => {
  try {
    await axios.post(`http://event-bus-srv:${portEventBus}/events`, {
      type,
      data,
    });
  } catch (error) {
    console.error(`sendEvent - Error forwarding event: ${error.message}`);
  }
};
