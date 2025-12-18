const express = require("express");
const cors = require("cors");
const equipmentRoutes = require("./routes/equipment");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/equipment", equipmentRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
