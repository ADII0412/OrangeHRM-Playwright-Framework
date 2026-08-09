import { Locator, Page } from "@playwright/test";
import BasePage from "./BasePage";
import { EmployeeDetailsPage } from "./EmployeeDetailsPage";
import { PIMPage } from "./PIMPage";
import type { Employee } from "../models/PIMModels";

export class AddEmployeePage extends BasePage{
    readonly pageHeading: Locator;

    // Employee Information
    readonly employeeImageInput: Locator;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;

    // Login Details
    readonly createLoginDetailsToggle: Locator;
    readonly usernameInput: Locator;
    readonly enabledStatusRadio: Locator;
    readonly disabledStatusRadio: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;

    // Actions
    readonly saveButton: Locator;
    readonly cancelButton: Locator;

    // Validation
    readonly requiredFieldErrors: Locator;

    constructor(page: Page){
        super(page);

        this.pageHeading = page.getByRole('heading',{name:'Add Employee'});

        // Employee Information
        this.employeeImageInput = page.locator("input[type='file']");
        this.firstNameInput = page.locator("input[name='firstName']");
        this.middleNameInput = page.locator("input[name='middleName']");
        this.lastNameInput = page.locator("input[name='lastName']");
        this.employeeIdInput = page.locator(".oxd-input-group").filter({ hasText: "Employee Id" }).locator("input");

        // Login Details
        this.createLoginDetailsToggle = page.locator(".oxd-switch-input");
        this.usernameInput = page.locator(".oxd-input-group").filter({ hasText: "Username" }).locator("input");
        this.enabledStatusRadio = page.getByRole("radio", { name: "Enabled" });
        this.disabledStatusRadio = page.getByRole("radio", { name: "Disabled" });
        this.passwordInput = page.locator(".user-password-cell input[type='password']");
        this.confirmPasswordInput = page.locator(".oxd-input-group").filter({ hasText: "Confirm Password" }).locator("input");

        // Actions
        this.saveButton = page.getByRole("button", { name: "Save" });
        this.cancelButton = page.getByRole("button", { name: "Cancel" });

        // Validation
        this.requiredFieldErrors = page.locator(".oxd-input-group__message");
    }

    // Employee Information
    async addEmployee(employee: Employee): Promise<EmployeeDetailsPage>{
        await this.firstNameInput.fill(employee.firstName);
        await this.fillIfProvided(this.middleNameInput,employee.middleName);
        await this.lastNameInput.fill(employee.lastName);
        await this.fillIfProvided(this.employeeIdInput,employee.employeeId);
        if(employee.photo){
            await this.employeeImageInput.setInputFiles(employee.photo);
        }
        if(employee.loginDetails){
            await this.createLoginDetailsToggle.click();
            await this.usernameInput.fill(employee.loginDetails.username);
            if(employee.loginDetails.status === "Enabled"){
                await this.enabledStatusRadio.click({ force: true });
            }else{
                await this.disabledStatusRadio.click({ force: true });
            }
            await this.passwordInput.fill(employee.loginDetails.password);
            await this.confirmPasswordInput.fill(employee.loginDetails.confirmPassword ?? employee.loginDetails.password);
        }   
        await this.saveButton.click();
        await this.page.getByRole("heading", { name: "Personal Details" }).waitFor({ state: "visible"});
        await this.waitForLoader();
        return new EmployeeDetailsPage(this.page);
    }

    async getEmployeeId(): Promise<string>{
        return await this.employeeIdInput.inputValue();
    }

    async clickCancel(): Promise<PIMPage>{
        await this.cancelButton.click();
        return new PIMPage(this.page);
    }

}