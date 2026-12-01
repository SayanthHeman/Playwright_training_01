const { test, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
const path = require('path');

test("Excel", async ({ page }) => {
  const filePath = path.join(__dirname, '..', 'testdata', 'loginData.xlsx');

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet('Sheet1');

  const username = String(worksheet.getCell('A2').value);
  const password = String(worksheet.getCell('B2').value);

  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  const prod = page.getByLabel('Products');
  await expect(prod).toBeVisible(); // checked if we landed on the page or not
});
