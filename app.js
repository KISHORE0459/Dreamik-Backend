const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const corsOptions = require("./config/cors.config");

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
app.use("/upload", require("./routes/upload.routes"));
app.use("/search", require("./routes/search.routes"));
app.use("/retrieve", require("./routes/retrieve.routes"));
app.use("/api", require("./routes/auth.routes"));
app.use("/reseller", require("./routes/reseller.routes"));
app.use("/api/coupons", require("./routes/coupon.routes"));
app.use("/orders", require("./routes/order.routes"));
app.use("/api/log", require("./routes/log.routes"));
app.use("/remove-bg", require("./routes/removebg.routes"));
app.use("/health", require("./routes/health.routes"));

module.exports = app;
