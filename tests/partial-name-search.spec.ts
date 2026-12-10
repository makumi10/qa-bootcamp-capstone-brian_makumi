import { expect, test } from '@playwright/test';

test('TS-01: API search returns a partial-name match', async ({ request }) => {
    test.fixme(true, 'Possible API defect: search omits Sledgehammer despite the confirmed partial-name rule; pending resolution.');

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products/search',
        { params: { q: 'hammer' } },
    );

    expect(response.status()).toBe(200);

    const body = await response.json() as { data: Array<{ name: string }> };
    const productNames = body.data.map((product) => product.name);

    expect(productNames).toContain('Sledgehammer');
});