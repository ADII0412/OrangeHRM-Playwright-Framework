import { Locator, Page } from "@playwright/test";
import BasePage from "./BasePage";
import { PersonalDetails } from "../models/PIMModels";


export class EmployeeDetailsPage extends BasePage{

    // Personal Details
    readonly employeeProfileImage: Locator;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly otherIdInput: Locator;
    readonly driversLicenseNumberInput: Locator;
    readonly licenseExpiryDateInput: Locator;
    readonly nationalityDropdown: Locator;
    readonly maritalStatusDropdown: Locator;
    readonly dateOfBirthInput: Locator;
    readonly maleRadioButton: Locator;
    readonly femaleRadioButton: Locator;
    readonly personalDetailsSaveButton: Locator;

    constructor(page: Page){
        super(page);

        this.employeeProfileImage = page.locator('.employee-image');
        this.firstNameInput = page.locator('input[name="firstName"]');
        this.middleNameInput = page.locator('input[name="middleName"]');
        this.lastNameInput = page.locator('input[name="lastName"]');
        this.employeeIdInput = page.locator('.oxd-input-group').filter({hasText:'Employee Id'}).locator('input');
        this.otherIdInput = page.locator('.oxd-input-group').filter({hasText:'Other Id'}).locator('input');
        this.driversLicenseNumberInput = page.locator('.oxd-input-group').filter({hasText:"Driver's License Number"}).locator('input');
        this.licenseExpiryDateInput = page.locator('.oxd-input-group').filter({hasText:'License Expiry Date'}).locator('input');
        this.nationalityDropdown = page.locator('.oxd-input-group').filter({hasText:'Nationality'}).locator('.oxd-select-text');
        this.maritalStatusDropdown = page.locator('.oxd-input-group').filter({hasText:'Marital Status'}).locator('.oxd-select-text');
        this.dateOfBirthInput = page.locator('.oxd-input-group').filter({hasText:'Date of Birth'}).locator('input');
        this.maleRadioButton = page.getByRole('radio',{name:'Male'});
        this.femaleRadioButton = page.getByRole('radio',{name:'Female'});
        this.personalDetailsSaveButton = page.getByRole('button',{name:'Save'});
    }

    // Personal Details
    async updatePersonalDetails(details: PersonalDetails): Promise<void>{
        await this.fillIfProvided(this.firstNameInput,details.firstName);
        await this.fillIfProvided(this.middleNameInput,details.middleName);
        await this.fillIfProvided(this.lastNameInput,details.lastName);
        await this.fillIfProvided(this.employeeIdInput,details.employeeId);
        await this.fillIfProvided(this.otherIdInput,details.otherId);
        await this.fillIfProvided(this.driversLicenseNumberInput,details.driversLicenseNumber);
        await this.fillIfProvided(this.licenseExpiryDateInput,details.licenseExpiryDate);
        await this.selectDropdown(this.nationalityDropdown,details.nationality);
        await this.selectDropdown(this.maritalStatusDropdown,details.maritalStatus);
        await this.fillIfProvided(this.dateOfBirthInput,details.dateOfBirth);

        if(details.gender === "Male"){
            await this.maleRadioButton.check();
        }

        if(details.gender === "Female"){
            await this.femaleRadioButton.check();
        }

        await this.personalDetailsSaveButton.click();
        await this.waitForLoader();
    }
}