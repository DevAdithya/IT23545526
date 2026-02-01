import { test, expect } from '@playwright/test';
import { TranslatorPage } from '../pages/translator.page';

test('Pos_UI_0001 – Real-time Sinhala output update', async ({ page }) => {
  const translator = new TranslatorPage(page);
  await translator.open();

  await translator.singlishInput.type('mama');
  let output = await translator.getSinhalaOutput();
  expect(output.length).toBeGreaterThan(0);

  await translator.singlishInput.type(' gedhara yanavaa');
  output = await translator.getSinhalaOutput();
  expect(output).toContain('ගෙදර');
});
