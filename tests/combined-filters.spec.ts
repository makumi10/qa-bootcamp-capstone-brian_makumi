import { expect, test } from '@playwright/test';
import { ToolshopPage } from '../pages/toolshop-page';

test('TS-02: Search, category, and price filters apply together', async ({ page }) => {
  
    const toolshop = new ToolshopPage(page);

    await toolshop.open();
    await toolshop.searchFor('hammer');
    await toolshop.chooseHammerCategory();
    await toolshop.setPriceRange(17, 100);

    await expect.poll(async () => {
        const cards = await toolshop.productCards.allInnerTexts();
        return cards.length > 0 && cards.every((card) => {
        const priceText = card.match(/\$\s*(\d+(?:\.\d{1,2})?)/);
        if (!/hammer/i.test(card) || !priceText) {
            return false;
        }

        const price = Number(priceText[1]);
        return price >= 17 && price <= 100;
        });
    }).toBe(true);
});
