const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

// API بسيط
let requests = [];

app.post("/api/request", (req, res) => {
  const data = req.body;
  requests.push(data);
  res.json({ message: "تم إرسال الطلب بنجاح" });
});

app.get("/api/requests", (req, res) => {
  res.json(requests);
});

// تقديم الواجهة
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});