import { test, expect, request } from '@playwright/test';
import { SearchPage } from '../../../pages/search-page';
import { stringify } from 'node:querystring';


test('[Результати пошуку]Картка процедури містить всі очікувані дані', async ({ page,request }) => {

const sellout = await request.get('https://procedure.prozorro.sale/api/search/byAuctionId/SPD001-UA-20250922-89135',{});
expect(sellout.status()).toBe(200);
const CBDsellout = await sellout.json();
const auctionTitle = CBDsellout.title.uk_UA
const auctionDescription = CBDsellout.description.uk_UA
const auctionAmount = stringify(CBDsellout.value.amount);
const auctionAddress = CBDsellout.items[0].address.countryName.uk_UA + ", " + CBDsellout.items[0].address.region.uk_UA + ", " + CBDsellout.items[0].address.locality.uk_UA + ", " + CBDsellout.items[0].address.streetAddress.uk_UA
const sellingEntity = CBDsellout.sellingEntity.name.uk_UA
const auctionId = CBDsellout.auctionId
const datePublished = CBDsellout.datePublished.slice(0, CBDsellout.datePublished.indexOf('T'))
const homepage = new SearchPage(page);

await page.goto("https://prozorro.sale/auction/?view_mode=list&aid=SPD001-UA-20250922-89135");
await homepage.visibleElements();
await expect(homepage.AuctionCard).toBeVisible();
await expect(homepage.AuctionCard.locator('.sc-main__title1')).toContainText(auctionTitle);
await expect(homepage.AuctionCard.locator('.sc-main__text-wrap')).toContainText(auctionDescription);
// await expect(homepage.AuctionCard.locator('.sc-rt__cost-num')).toContainText(auctionAmount);
await expect(homepage.AuctionCard.locator('.sc-main__location')).toContainText(auctionAddress);
await expect(homepage.AuctionCard.locator('.sc-main__organizer')).toContainText(sellingEntity);
await expect(homepage.AuctionCard.locator('.sc-main__id')).toContainText(auctionId);
await expect(homepage.AuctionCard.locator('.sc-main__name')).toContainText('Мала приватизація');
await expect(homepage.AuctionCard.locator('.sc-main__auction')).toContainText('Голландський аукціон');
await expect(homepage.AuctionCard.locator('.sc-rt__announced')).toContainText(datePublished);

});

