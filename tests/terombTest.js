/*
* File: teromb.spec.js
* Author: Doktor Kristóf Márk
* Copyright: 2026, Doktor Kristróf
* Group: Szoft I/N
* Date: 2026-05-15
* Github: https://github.com/dokkristof/
* Licenc: MIT
*/


import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://szit.hu/m/teromb/');
});



test('Rombusz kerülete és területe teszt', async ({ page }) => {
  await expect(page).toHaveTitle(/Rombusz/);
});


test('Első teszteset', async ({ page }) => {

  await page.locator('#diamondSide').fill('30');
  await page.locator('#alphaAngle').fill('35');
  await page.locator('#calcButton').click();

  await expect(page.locator('#perimeter'))
    .toHaveValue('120');

  const area = await page.locator('#area').inputValue();

  expect(Number(area))
    .toBeCloseTo(516.2187927159414, 10);
});



test('Második teszteset', async ({ page }) => {

  await page.locator('#diamondSide').fill('123');
  await page.locator('#alphaAngle').fill('117');
  await page.locator('#calcButton').click();

  await expect(page.locator('#perimeter'))
    .toHaveValue('492');

  const area = await page.locator('#area').inputValue();

  expect(Number(area))
    .toBeCloseTo(13480.037704445818, 10);
});



test('Harmadik teszteset', async ({ page }) => {

  await page.locator('#diamondSide').fill('47');
  await page.locator('#alphaAngle').fill('29');
  await page.locator('#calcButton').click();

  await expect(page.locator('#perimeter'))
    .toHaveValue('188');

  const area = await page.locator('#area').inputValue();

  expect(Number(area))
    .toBeCloseTo(1070.9444511241586, 10);
});



test('Negyedik teszteset', async ({ page }) => {

  await page.locator('#diamondSide').fill('1');
  await page.locator('#alphaAngle').fill('1');
  await page.locator('#calcButton').click();

  await expect(page.locator('#perimeter'))
    .toHaveValue('4');

  const area = await page.locator('#area').inputValue();

  expect(Number(area))
    .toBeCloseTo(0.01745240643728351, 10);
});