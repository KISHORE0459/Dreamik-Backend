const XLSX = require("xlsx");
const fs = require("fs");
const { Client } = require("basic-ftp");
const FTP_CONFIG = require("../config/ftp.config");

const FTP_FOLDER = "/SearchLogs";
const FILE_NAME = "search_history.xlsx";

exports.updateSearchHistory = async (searchTerm) => {
  const client = new Client();
  await client.access(FTP_CONFIG);

  let data = [];

  try {
    await client.downloadTo(FILE_NAME, `${FTP_FOLDER}/${FILE_NAME}`);
    const workbook = XLSX.readFile(FILE_NAME);
    data = XLSX.utils.sheet_to_json(workbook.Sheets.SearchHistory);
  } catch {}

  const row = data.find((d) => d["Search Term"] === searchTerm);
  row ? row.Count++ : data.push({ "Search Term": searchTerm, Count: 1 });

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(data),
    "SearchHistory"
  );
  XLSX.writeFile(wb, FILE_NAME);

  await client.uploadFrom(FILE_NAME, `${FTP_FOLDER}/${FILE_NAME}`);
  client.close();
};
