import type { LoginDetails } from "./LoginDetails";

export interface Employee{
    firstName: string;
    lastName: string;
    middleName?: string;
    employeeId?: string;
    photo?: string;
    loginDetails?: LoginDetails;
}

export interface EmployeeSearchOptions{
    employeeName?: string;
    employeeId?: string;
    employmentStatus?: string;
    include?: string;
    supervisorName?: string;
    jobTitle?: string;
    subUnit?: string;
}

export interface PersonalDetails{
    firstName?: string;
    middleName?: string;
    lastName?: string;
    employeeId?: string;
    otherId?: string;
    driversLicenseNumber?: string;
    licenseExpiryDate?: string;
    nationality?: string;
    maritalStatus?: string;
    dateOfBirth?: string;
    gender?: "Male" | "Female";
}

export interface ContactDetails{
    street1?: string;
    street2?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
    homePhone?: string;
    mobilePhone?: string;
    workPhone?: string;
    workEmail?: string;
    otherEmail?: string;
}

export interface EmergencyContact{
    name: string;
    relationship: string;
    mobile?: string;
}

export interface Dependent{
    name: string;
    relationship: string;
    dateOfBirth?: string;
}

export interface ImmigrationRecord{
    document: "Passport" | "Visa";
    number: string;
    issuedBy?: string;
    issuedDate?: string;
    expiryDate?: string;
    eligibleStatus?: string;
    eligibleReviewDate?: string;
    comments?: string;
}

export interface Attachment{
    file: string;
    description?: string;
}

export interface EmployeePhoto{
    photo: string;
}