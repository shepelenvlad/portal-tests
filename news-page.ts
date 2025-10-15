import { expect, Locator, Page } from '@playwright/test';


export class ProzorroHomePage {
    readonly url ="https://prozorro.sale/";
    readonly page: Page;
    readonly Baner: Locator;
    readonly SearchPlugin: Locator;
    readonly CategoriesPlugin:Locator;
    readonly PopularAuctionsPlugin: Locator;
    readonly AuctionSelection: Locator;
    readonly StatisticsPlugin:Locator;
    readonly HowItsWorkPlugin:Locator;
    readonly SupportPlugin:Locator;

    constructor(page: Page) {
        this.page = page;
        this.Baner = page.locator('.swiper__section.banner__wrap');
        this.SearchPlugin = page.locator('.search-form__card');
        this.CategoriesPlugin = page.locator('.plugin-padding-top-bottom.categories');
        this.PopularAuctionsPlugin = page.locator('.plugin-padding-top-bottom.categories');
        this.AuctionSelection = page.locator('.auction-selection.container-1120');
        this.StatisticsPlugin = page.locator('.plugin-padding-top-bottom.statistics');
        this.HowItsWorkPlugin = page.locator('.plugin-padding-top-bottom.card');
        this.SupportPlugin = page.locator('html>body>div:nth-of-type(2)');
    }
    
    async goto(){
        await this.page.goto(this.url);
        await this.page.getByRole('button', { name: 'Close', exact: true }).click();
    }
    async visibleElements(){
        await this.Baner.waitFor({state:"visible"});
        await this.SearchPlugin.waitFor({state:"visible"});
        await this.CategoriesPlugin.waitFor({state:"visible"});
        await this.PopularAuctionsPlugin.waitFor({state:"visible"});
        await this.AuctionSelection.waitFor({state:"visible"});
        await this.StatisticsPlugin.waitFor({state:"visible"});
        await this.HowItsWorkPlugin.waitFor({state:"visible"});
        await this.SupportPlugin.waitFor({state:"visible"});
    }
}