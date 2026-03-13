@falcon
Feature: ZorWare Generate Billing Invoices


Scenario: Verify User Able to Generate New Billing Batch
        Given the user is on the Zorware Billing Invoices page
        When the user enters valid details and clicks on the "Generate Billing Batch" button
        Then the billing batch should be successfully generated

#Bug 502952
 Scenario: Verify User Able to Generate Copy of Invoices Email
        Given the user is on the Zorware Billing Invoices page
        When the user enters valid details and clicks on the "Generate Email" button
        Then the email copyof invoices should be successfully generated