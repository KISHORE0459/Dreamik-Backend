const { updateSearchHistory } = require("../services/excel.service");

exports.saveSearch = async (req, res) => {
  const { searchTerm } = req.body;
  if (!searchTerm)
    return res.status(400).json({ error: "Search term required" });

  await updateSearchHistory(searchTerm);
  res.json({ message: "Search saved successfully" });
};
