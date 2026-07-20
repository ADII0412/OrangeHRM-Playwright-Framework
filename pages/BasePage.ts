import { Page, Locator } from "@playwright/test";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default class BasePage {

    readonly page: Page;
    readonly header: Header;
    readonly sidebar: Sidebar;

    constructor(page: Page){
        this.page = page;
        this.header = new Header(page);
        this.sidebar = new Sidebar(page);
    }

    async refresh(){
        await this.page.reload();
    }

    async waitForLoader(){
        await this.page.locator('.oxd-loading-spinner').waitFor({state:'hidden'});
    }

    protected async fillIfProvided(locator: Locator, value?: string){
        if(value !== undefined){
            await locator.fill(value);
        }
    }

    protected async selectDropdown(dropdown: Locator, option?: string){
        if(option !== undefined){
            await dropdown.click();
            await this.page.getByRole("option",{name:option,exact:true}).click();
        }
    }

    protected async checkRadio(locator: Locator, checked?: boolean){
        if(checked){
            await locator.check();
        }
    }
}