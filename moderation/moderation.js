const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());
const port = 4003;

const handleEvent = async (type, data) => {
  console.log("Event received:", type);
  if (type === "CommentCreated") {
    const { id, content, postId } = data;
    const status = content.includes("orange") ? "rejected" : "approved";

    await axios.post("http://event-bus-srv:4005/events", {
      type: "CommentModerated",
      data: {
        id: data.id,
        content: data.content,
        postId: data.postId,
        status,
      },
    });
  }
};

app.post("/events", async (req, res) => {
  const { type, data } = req.body;
  await handleEvent(type, data);
  res.send({ status: "OK" });
});

app.listen(port, async () => {
  console.log(`Moderation service listening on port ${port}`);

  const res = await axios.get("http://event-bus-srv:4005/events");
  for (let event of res.data) {
    console.log("Processing event:", event.type);
    handleEvent(event.type, event.data);
  }
});
