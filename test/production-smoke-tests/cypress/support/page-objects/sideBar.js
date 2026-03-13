class SideBar
{
    getLogo()
    {
        return cy.get('img[class="menu-img"]')
    }

    getMenuButton()
    {
        return cy.get('#menuLink > div')
    }

        getHomeMenu()
        {
            return cy.get('a').contains('Home')
        }

        getAdministrationMenu()
        {
            return cy.get('a').contains('Administration')
        }
            getMyAccountMenu()
            {
                return cy.get('a').contains('My Account')
            }
            getServicesMenu()
            {
                return cy.get('a').contains('Services')
            }
            getPostalCodeMenu()
            {
                return cy.get('a').contains('Postal Code Search')
            }
            geConceptMenu()
            {
                return cy.get('a').contains('Concept Defaults')
            }
            getMarketingMenu()
            {
                return cy.get('a').contains('Marketing Admin')
            }
            getRBWAndBGMenu()
            {
                return cy.get('a').contains('RBW Certs & BG Checks')
            }
            getFranchiseProfileMenu()
            {
                return cy.get('a').contains('Franchise Profiles')
            }
            getFranchiseEmailsMenu()
            {
                return cy.get('a').contains('Franchise Emails')
            }
            getManagedUsersMenu()
            {
                return cy.get('a').contains('Managed Users')
            }
            getTANConfigMenu()
            {
                return cy.get('a').contains('TAN Configuration')
            }

        getBillingMenu()
        {
            return cy.get('a').contains('Billing')
        }

        getMLYBrochuresMenu()
        {
            return cy.get('a').contains('MLY Brochures')
        }

        getReportsMenu()
        {
            return cy.get('a').contains('Reports')
        }

        getReferNeighborMenu()
        {
            return cy.get('a').contains('Refer a Neighbor Activity Report')
        }

        getGiftCertsMenu()
        {
            return cy.get('a').contains('Gift Certificates')
        }
            getCertsAdminMenu()
            {
                return cy.get('a').contains('Gift Certificates Admin')
            }

        getDonationsMenu()
        {
            return cy.get('a').contains('Ms Molly Donations')
        }

        getCallCenterMenu()
        {
            return cy.get('a').contains('Call Center')
        }
            getPostalCodesMenu()
            {
                return cy.get('a').contains('Postal Codes')
            }
            getMasterCustomerMenu()
            {
                return cy.get('a').contains('Master Customer Search')
            }
            getCallCentersMenu()
            {
                return cy.get('a').contains('Call Centers')
            }
            getPhoneCampaignsMenu()
            {
                return cy.get('a').contains('Phone Campaigns')
            }
            getConceptNotfMenu()
            {
                return cy.get('a').contains('Concept Notifications')
            }

        getKnowledgeBaseMenu()
        {
            return cy.get('a').contains('Knowledge Base')
        }

            getItemsMenu()
            {
                return cy.get('a').contains('Items')
            }
            getCategoriesMenu()
            {
                return cy.get('a').contains('Categories')
            }
            getSectionsMenu()
            {
                return cy.get('a').contains('Sections')
            }
            getItemTypesMenu()
            {
                return cy.get('a').contains('Item Types')
            }

        getRMSMenu()
        {
            return cy.get('a').contains('Royalty Management System')
        }
            getFDDManagementMenu()
            {
                return cy.get('a').contains('FDD Management')
            }
            getFranchisorRMMenu()
            {
                return cy.get('a').contains('Franchisor Royalty Management')
            }
            getFranchiseeMMenu()
            {
                return cy.get('a').contains('Franchisee Management')
            }
            getContractMMenu()
            {
                return cy.get('a').contains('Contract Management')
            }
            getBatchManagementMenu()
            {
                return cy.get('a').contains('Batch Management')
            }
            getPeriodReportManagementMenu()
            {
                return cy.get('a').contains('Period Report Management')
            }
            getManualSalesEntryMenu()
            {
                return cy.get('a').contains('Manual Sales Entry')
            }
            getTaxReturnAnalysesMenu()
            {
                return cy.get('a').contains('Tax Return Analyses')
            }
            getFranchiseEntitiesMenu()
            {
                return cy.get('a').contains('Franchise Entities')
            }
        
        getManagedDPPsMenu()
        {
            return cy.get('a').contains('Managed DPPs')
        }

        getLegalITTMenu()
        {
            return cy.get('a').contains('Legal ITT Management')
        }

        getApiHelpMenu()
        {
            return cy.get('a').contains('Api Help')
        }

    getContractMMenu()
    {
        return cy.get('a').contains('Contract Management')
    }

    getBatchMMenu()
    {
        return cy.get('a').contains('Batch Management')
    }

    getPeriodReportMMenu()
    {
        return cy.get('a').contains('Period Report Management')
    }
    getTaxReportAnalysesMenu() 
    {
        return cy.get('a').contains('Tax Return Analyses')
    }
    getFranchiseEntitiesMenu()
    {
        return cy.get('a').contains('Franchise Entities')
    }
    getEmployeeBiosMenu()
    {
        return cy.get('a').contains('Employee Bios')
    }
    getRMSDashBaordMenu()
    {
        return cy.get('a').contains('RMS Dashboard')
    }
    getRMSApprovalsMenu()
    {
        return cy.get('a').contains('RMS Approvals')
    }
}

export default SideBar;