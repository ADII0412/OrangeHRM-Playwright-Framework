import { Locator, Page } from "@playwright/test";
import BasePage from "./BasePage";
import { AddEmployeePage } from "./AddEmployeePage";
import { EmployeeDetailsPage } from "./EmployeeDetailsPage";
import type { EmployeeSearchOptions } from "../models/PIMModels";

export class PIMPage extends BasePage{
    readonly pageTitle: Locator;

    // Employee Search
    readonly employeeNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly employmentStatusDropdown: Locator;
    readonly includeDropdown: Locator;
    readonly supervisorNameInput: Locator;
    readonly jobTitleDropdown: Locator;
    readonly subUnitDropdown: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;

    // Employee List
    readonly addButton: Locator;
    readonly employeeRows: Locator;
    readonly confirmDeleteButton: Locator;
    readonly noRecordsFoundText: Locator;

    constructor(page: Page){
        super(page);

        this.pageTitle = page.getByRole("heading",{name:"PIM"})

        // Employee Search
        this.employeeNameInput = page.locator(".oxd-input-group").filter({ hasText: "Employee Name" }).locator("input");
        this.employeeIdInput = page.locator(".oxd-input-group").filter({ hasText: "Employee Id" }).locator("input");;
        this.employmentStatusDropdown = page.locator(".oxd-input-group").filter({ hasText: "Employment Status" }).locator(".oxd-select-wrapper");
        this.includeDropdown = page.locator(".oxd-input-group").filter({ hasText: "Include" }).locator(".oxd-select-wrapper");
        this.supervisorNameInput = page.locator(".oxd-input-group").filter({ hasText: "Supervisor Name" }).locator("input");
        this.jobTitleDropdown = page.locator(".oxd-input-group").filter({ hasText: "Job Title" }).locator(".oxd-select-wrapper");
        this.subUnitDropdown = page.locator(".oxd-input-group").filter({ hasText: "Sub Unit" }).locator(".oxd-select-wrapper");
        this.searchButton = page.getByRole("button", { name: "Search" });
        this.resetButton = page.getByRole("button", { name: "Reset" });

        // Employee List
        this.addButton = page.getByRole("button", { name: "Add" });
        this.employeeRows = page.locator('.oxd-table-card');
        this.confirmDeleteButton = page.getByRole("button", { name: "Yes, Delete" });
        this.noRecordsFoundText = page.getByText('No Records Found');
    }

    // Employee Search
    async searchEmployee(options: EmployeeSearchOptions): Promise<void>{
        if(options.employeeName){
            await this.employeeNameInput.fill(options.employeeName);
        }

        if(options.employeeId){
            await this.employeeIdInput.fill(options.employeeId);
        }

        if(options.employmentStatus){
            await this.employmentStatusDropdown.click();
            await this.page.getByRole("option", { name: options.employmentStatus }).click();
        }

        if(options.include){
            await this.includeDropdown.click();
            await this.page.getByRole("option", { name: options.include }).click();
        }

        if(options.supervisorName){
            await this.supervisorNameInput.fill(options.supervisorName);
        }

        if(options.jobTitle){
            await this.jobTitleDropdown.click();
            await this.page.getByRole("option", { name: options.jobTitle }).click();
        }

        if(options.subUnit){
            await this.subUnitDropdown.click();
            await this.page.getByRole("option", { name: options.subUnit }).click();
        }

        await this.searchButton.click();
        await this.waitForLoader();
    }

    async resetSearch(): Promise<void>{
        await this.resetButton.click();
        await this.waitForLoader()
    }

    // Employee List
    employeeRow(employeeId: string): Locator{
        return this.employeeRows.filter({has: this.page.getByText(employeeId,{exact:true})});
    }

    employeeExists(employeeId: string): Locator{
        return this.employeeRows.filter({has: this.page.getByText(employeeId,{exact:true})});
    }

    async clickAddEmployee(): Promise<AddEmployeePage>{
        await this.addButton.click();
        return new AddEmployeePage(this.page);
    }

    async openEmployee(employeeId: string): Promise<EmployeeDetailsPage>{
        await this.employeeRow(employeeId).locator('.bi-pencil-fill').click();
        return new EmployeeDetailsPage(this.page);
    }

    async deleteEmployee(employeeId: string): Promise<void>{
        await this.employeeRow(employeeId).locator('.bi-trash').click();
        await this.confirmDeleteButton.click();
        await this.waitForLoader();
    }
}