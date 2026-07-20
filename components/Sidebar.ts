import { Locator, Page } from "@playwright/test";
import { DashboardPage } from "../pages/DashboardPage";
import { AdminPage } from "../pages/AdminPage";
import { PIMPage } from "../pages/PIMPage";
import { LeavePage } from "../pages/LeavePage";

export default class Sidebar {
    readonly page: Page;
    readonly dashboardLink: Locator;
    readonly adminLink: Locator;
    readonly pimLink: Locator;
    readonly leaveLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
        this.adminLink = page.getByRole('link', { name: 'Admin' });
        this.pimLink = page.getByRole('link', { name: 'PIM' });
        this.leaveLink = page.getByRole('link', { name: 'Leave' });

    }

    async gotoDashboard(): Promise<DashboardPage> {
        await this.dashboardLink.click();
        return new DashboardPage(this.page);
    }

    async gotoAdmin(): Promise<AdminPage> {
        await this.adminLink.click();
        return new AdminPage(this.page);
    }

    async gotoPIM(): Promise<PIMPage> {
        await this.pimLink.click();
        return new PIMPage(this.page);
    }

    async gotoLeave(): Promise<LeavePage> {
        await this.leaveLink.click();
        return new LeavePage(this.page);
    }

}