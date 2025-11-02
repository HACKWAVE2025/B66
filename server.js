const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/internships", require("./routes/internships"));
app.use("/api/ideas", require("./routes/ideas"));
app.use("/api/mentoring", require("./routes/mentoring"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/contact", require("./routes/contact"));

app.listen(process.env.PORT, () =>
  console.log(`✅ Backend running on port ${process.env.PORT}`)
);
