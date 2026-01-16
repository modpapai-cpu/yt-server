const express = require("express");
const app = express();

app.use(express.json());

app.post("/download", (req, res) => {
  const { url } = req.body;

  if (!url || !url.includes("youtube.com")) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  // ⚠️ Here actual download logic goes (yt-dlp)
  res.json({
    message: "Link received",
    note: "Downloader logic add later"
  });
});

app.get("/", (req, res) => {
  res.send("Server is running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on", PORT));
