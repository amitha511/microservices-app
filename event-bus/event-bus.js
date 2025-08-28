const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
const port = 4005;
app.use(bodyParser.json());

const events = [];

app.post("/events", async (req, res) => {
  try {
    const event = req.body;
    console.log("Event received:", event);
    events.push(event);
    await axios.post("http://posts-clusterip-srv:4000/events", event); // Posts service
    await axios.post("http://comments-clusterip-srv:4001/events", event); // Comments service
    await axios.post("http://query-clusterip-srv:4002/events", event); // Query service
    await axios.post("http://moderation-srv:4003/events", event); // Moderation service
    res.status(200).send({ status: "OK" });
  } catch (error) {
    console.error(`Error forwarding event: ${error.message}`);
    res.status(500).send({ status: "Error", message: error.message });
  }
});

app.get("/events", (req, res) => {
  res.send(events);
});

app.listen(port, () => {
  console.log(`Event bus listening at http://event-bus-srv:${port}`);
});
