import { test, expect } from '@playwright/test';
import { TranslatorPage } from '../pages/translator.page';

test.describe('Negative Functional Test Cases', () => {

  test('Neg_Fun_0001 – Empty input', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('');
    const output = await translator.getSinhalaOutput();

    // No Sinhala output expected
    expect(output.length).toBe(0);
  });

  test('Neg_Fun_0002 – Symbols only', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('!!!???');
    const output = await translator.getSinhalaOutput();

    // Symbols should not produce Sinhala
    expect(output.length).toBe(0);
  });

  test('Neg_Fun_0004 – Mixed Sinhala + Singlish', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('mama ගෙදර yanavaa');
    const output = await translator.getSinhalaOutput();

    // Partial or inconsistent output may appear
    expect(output.length).toBeGreaterThan(0);
  });

  test('Neg_Fun_0007 – Numbers only', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('123456');
    const output = await translator.getSinhalaOutput();

    // Numbers should not produce Sinhala translation
    expect(output.length).toBe(0);
  });

});
