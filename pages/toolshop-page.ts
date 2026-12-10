import { expect, Locator, Page } from '@playwright/test';

export class ToolshopPage {
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly hammerCategory: Locator;
  readonly minPriceSlider: Locator;
  readonly maxPriceSlider: Locator;
  readonly productCards: Locator;

  constructor(private readonly page: Page) {
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.hammerCategory = page.getByRole('checkbox', { name: 'Hammer', exact: true });
    this.minPriceSlider = page.getByRole('slider', { name: 'ngx-slider', exact: true });
    this.maxPriceSlider = page.getByRole('slider', { name: 'ngx-slider-max', exact: true });
    this.productCards = page.getByRole('link').filter({
      has: page.getByRole('heading', { level: 5 }),
    });
  }

  async open(): Promise<void> {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async searchFor(term: string): Promise<void> {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async chooseHammerCategory(): Promise<void> {
    await this.hammerCategory.check();
  }

  async setPriceRange(minimum: number, maximum: number): Promise<void> {
    await this.setSliderValue(this.minPriceSlider, minimum);
    await this.setSliderValue(this.maxPriceSlider, maximum);
  }

  private async setSliderValue(slider: Locator, target: number): Promise<void> {
    const currentValue = Number(await slider.getAttribute('aria-valuenow'));
    const minimumValue = Number(await slider.getAttribute('aria-valuemin'));
    const maximumValue = Number(await slider.getAttribute('aria-valuemax'));

    expect(Number.isFinite(currentValue)).toBe(true);
    expect(target).toBeGreaterThanOrEqual(minimumValue);
    expect(target).toBeLessThanOrEqual(maximumValue);

    if (currentValue > target) {
      await slider.press('Home');
      for (let value = minimumValue; value < target; value += 1) {
        await slider.press('ArrowRight');
      }
    } else {
      for (let value = currentValue; value < target; value += 1) {
        await slider.press('ArrowRight');
      }
    }

    await expect(slider).toHaveAttribute('aria-valuenow', String(target));
  }
}