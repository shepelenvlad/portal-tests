import { expect, Locator, Page } from '@playwright/test';


export class SearchPage {
    readonly url ="https://prozorro.sale/auction/?view_mode=list&";
    readonly page: Page;
    readonly Breadcrumbs: Locator;
    readonly SearchPlugin: Locator;
    readonly SearchResultList: Locator;
    readonly SearchFilters: Locator;
    readonly Pagination: Locator;
    readonly AuctionSelection: Locator;
    readonly AdvertisingPlugin: Locator;
    readonly AuctionCard: Locator;

    constructor(page: Page) {
        this.page = page;
        this.Breadcrumbs = page.locator('.breadcrumbs.breadcrumbs-detail');
        this.SearchPlugin = page.locator('.search-form__card');
        this.SearchResultList = page.locator('.resault-search__body-wrap.js__search_list_result');
        this.SearchFilters = page.locator('.resault-search__sidebar-list-wrapper');
        this.Pagination = page.locator('.pagination');
        this.AuctionSelection = page.locator('.auction-selection.container-1120');
        this.AdvertisingPlugin = page.locator('section.adver.advertiser');
        this.AuctionCard = page.locator('.search-card');
    }

    async goto(){
        await this.page.goto(this.url);
    }

    async visibleElements(){
        await this.Breadcrumbs.waitFor({state:"visible"});
        await this.SearchPlugin.waitFor({state:"visible"});
        await this.SearchResultList.waitFor({state:"visible"});
        await this.SearchFilters.waitFor({state:"visible"});
        await this.AuctionSelection.waitFor({state:"visible"});
        await this.AdvertisingPlugin.waitFor({state:"visible"})
    }
}