const axios = require("axios");

exports.removeBG = async (req, res) => {
  const response = await axios.post(
    "https://api.remove.bg/v1.0/removebg",
    {
      image_file: req.file.buffer,
      size: "auto",
    },
    {
      headers: {
        "X-Api-Key": process.env.REMOVE_BG_KEY,
        "Content-Type": "multipart/form-data",
      },
      responseType: "arraybuffer",
    }
  );

  res.set("Content-Type", "image/png");
  res.send(response.data);
};
