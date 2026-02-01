import { test, expect } from '@playwright/test';
import { TranslatorPage } from '../pages/translator.page';

test.describe('Positive Functional Test Cases', () => {

  test('Pos_Fun_0001 – Simple daily sentence', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('mama gedhara yanavaa.');
    const output = await translator.getSinhalaOutput();

    // Sinhala output must be generated
    expect(output).toMatch(/[අ-ෆ]/);
    expect(output.length).toBeGreaterThan(0);
  });

  test('Pos_Fun_0004 – Interrogative greeting', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('oyaata kohomadha?');
    const output = await translator.getSinhalaOutput();

    // Question translated to Sinhala
    expect(output).toMatch(/[අ-ෆ]/);
  });

  test('Pos_Fun_0007 – Polite request', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish(
      'karuNaakaralaa mata podi udhavvak karanna puLuvandha?'
    );

    const output = await translator.getSinhalaOutput();

    // Polite Sinhala sentence expected
    expect(output).toMatch(/[අ-ෆ]/);
  });

  test('Pos_Fun_0014 – Mixed Singlish + English (Zoom)', async ({ page }) => {
    const translator = new TranslatorPage(page);
    await translator.open();

    await translator.typeSinglish('Zoom meeting ekak thiyennee heta.');
    const output = await translator.getSinhalaOutput();

    // Sinhala output should exist even with English words
    expect(output).toMatch(/[අ-ෆ]/);
  });

});
