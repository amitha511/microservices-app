const express = require("express");
const bodyParser = require("body-parser");
const { randomBytes } = require("crypto");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
const port = 4001;
const portEventBus = 4005;
app.use(bodyParser.json());

const commentsByPost = {};

//when a comment is requested
app.get("/posts/:id/comments", async (req, res) => {
  res.send(commentsByPost[req.params.id] || []);
});

//when a comment is created
app.post("/posts/:id/comments", (req, res) => {
  const id = randomBytes(4).toString("hex");
  const { content } = req.body;
  const postId = req.params.id;
  const status = "pending";
  if (!commentsByPost[postId]) {
    commentsByPost[postId] = [];
  }
  commentsByPost[postId].push({ id, content, status });
  sendEvent("CommentCreated", { id, content, postId, status });
  res.status(201).send({ id, message: "Comment created successfully" });
});

app.post("/events", async (req, res) => {
  const { type, data } = req.body;
  console.log("Event received:", type);

  if (type === "CommentModerated") {
    const { id, content, postId, status } = data;
    const comments = commentsByPost[postId];
    const comment = comments.find((c) => c.id === id);
    if (comment) {
      comment.status = status;
    }
    await sendEvent("CommentUpdate", data);
  }
  res.send({ status: "OK" });
});

app.listen(port, () => {
  console.log(
    `Comments service is running on port http://comments-clusterip-srv:${port}`
  );
});

const sendEvent = async (type, data) => {
  try {
    await axios.post(`http://event-bus-srv:${portEventBus}/events`, {
      type,
      data,
    });
  } catch (error) {
    console.error(`Error forwarding event: ${error.message}`);
  }
};
