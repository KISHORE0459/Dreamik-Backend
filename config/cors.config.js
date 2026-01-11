const allowedOrigins = [
  "http://localhost:5173",
  "https://www.dreamikai.com",
  "https://dreamikai.com",
  "https://www.dreamik.com",
  "https://dreamik.com",
];

module.exports = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) callback(null, true);
    else callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
