const express = require("express");

const blogRoutes = require("./controllers/blog");

const app = express();

app.use(express.json());

app.use("/", blogRoutes);

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server ${PORT} portda ishlayapti`);
});