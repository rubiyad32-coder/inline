const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  const name = req.query.name;
  res.send("Hi " + name);
});

app.get("/contact", (req, res) => {
  res.send("Contact Page");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
