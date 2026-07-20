import { Locator, Page } from "@playwright/test";
import BasePage from "./BasePage";

export class LeavePage extends BasePage{
    readonly applyTab: Locator;
    readonly myLeaveTab: Locator;
    readonly leaveListTab: Locator;
    readonly entitlementsTab: Locator;
    readonly configureTab: Locator;

    readonly leaveTypeDropdown: Locator;
    readonly fromDateInput: Locator;
    readonly toDateInput: Locator;
    readonly partialDaysDropdown: Locator;
    readonly durationDropdown: Locator;
    readonly commentInput: Locator;
    readonly attachmentInput: Locator;

    readonly employeeNameInput: Locator;

    readonly statusDropdown: Locator;

    readonly applyButton: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;
    readonly cancelButton: Locator;
    readonly approveButton: Locator;
    readonly rejectButton: Locator;
    readonly saveButton: Locator;

    constructor(page: Page){
        super(page);

        this.applyTab = page.getByRole('link', { name: 'Apply' });
        this.myLeaveTab = page.getByRole('link', { name: 'My Leave' });
        this.leaveListTab = page.getByRole('link', { name: 'Leave List' });
        this.entitlementsTab = page.getByRole('link', { name: 'Entitlements' });
        this.configureTab = page.getByRole('link', { name: 'Configure' });

        this.leaveTypeDropdown = page.locator('.oxd-select-text').first();
        this.fromDateInput = page.getByPlaceholder('yyyy-dd-mm').first();
        this.toDateInput = page.getByPlaceholder('yyyy-dd-mm').nth(1);
        this.partialDaysDropdown = page.locator('.oxd-select-text').nth(1);
        this.durationDropdown = page.locator('.oxd-select-text').nth(2);
        this.commentInput = page.locator('textarea');
        this.attachmentInput = page.locator('input[type="file"]');

        this.employeeNameInput = page.getByPlaceholder('Type for hints...');

        this.statusDropdown = page.locator('.oxd-select-text');

        this.applyButton = page.getByRole('button', { name: 'Apply' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.approveButton = page.getByRole('button', { name: 'Approve' });
        this.rejectButton = page.getByRole('button', { name: 'Reject' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async openApplyLeave(): Promise<void>{
        await this.applyTab.click();
    }

    async applyLeave(leaveType: string, fromDate: string, toDate: string, comment?: string): Promise<void>{
        await this.leaveTypeDropdown.click();
        await this.page.getByRole('option', { name: leaveType }).click();
        await this.fromDateInput.fill(fromDate);
        await this.toDateInput.fill(toDate);

        if(comment){
            await this.commentInput.fill(comment);
        }

        await this.applyButton.click();
    }

    async uploadAttachment(filePath: string): Promise<void>{
        await this.attachmentInput.setInputFiles(filePath);
    }

    async openMyLeave(): Promise<void>{
        await this.myLeaveTab.click();
    }

    async searchLeave(status: string, fromDate: string, toDate: string): Promise<void>{
        await this.statusDropdown.first().click();
        await this.page.getByRole('option', { name: status }).click();
        await this.fromDateInput.fill(fromDate);
        await this.toDateInput.fill(toDate);
        await this.searchButton.click();
    }

    async resetLeaveSearch(): Promise<void>{
        await this.resetButton.click();
    }

    async cancelLeave(): Promise<void>{
        await this.cancelButton.click();
    }

    async openLeaveList(): Promise<void>{
        await this.leaveListTab.click();
    }

    async approveLeave(): Promise<void>{
        await this.approveButton.click();
    }

    async rejectLeave(): Promise<void>{
        await this.rejectButton.click();
    }

    async openEntitlements(): Promise<void>{
        await this.entitlementsTab.click();
    }

    async assignLeaveEntitlement(employeeName: string): Promise<void>{
        await this.employeeNameInput.fill(employeeName);
        await this.saveButton.click();
    }

    async openConfigure(): Promise<void>{
        await this.configureTab.click();
    }
}