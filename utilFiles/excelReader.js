const ExcelJS = require('exceljs');

async function readExcelData(filePath, sheetName = 'Sheet1') {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(sheetName);

  const headers = [];
  const data = [];

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) {
      row.eachCell((cell, colNumber) => {
        headers[colNumber] = String(cell.value);
      });
    } else {
      const record = {};
      row.eachCell((cell, colNumber) => {
        record[headers[colNumber]] = String(cell.value);
      });
      data.push(record);
    }
  });

  return data;
}

module.exports = { readExcelData };
