

import { expect, Locator, Page } from '@playwright/test'

export class HomePage {
   customerName: Locator
   totalBalance: Locator
   creditAvailable: Locator
   dueToday: Locator

  constructor(page: Page) {
    this.customerName = page.locator('.logged-user-name')
    this.totalBalance = page.locator('.balance-value span').nth(0)
    this.creditAvailable = page.locator('div[class="balance"] [class="balance-value"]')
    this.dueToday = page.locator('div[class="balance"] [class="balance-value danger"]')
}

  async validateCurrentCustomer(expectedCustomer: string): Promise<void> {
    
    await expect(this.customerName).toBeVisible()
    await expect(this.customerName).toHaveText(expectedCustomer)
  }

  async totalBalanceCheck(expectedTotalBalance: string): Promise<void> {
    
     expect(this.totalBalance).toHaveText(expectedTotalBalance)
  }

   async availableCreditCheck(expectedAvailableCredit: string): Promise<void> {
    
     expect(this.creditAvailable).toBeVisible()
     expect(this.creditAvailable).toHaveText(expectedAvailableCredit)
  }

  async amountDueToday(expecteDueToday: string): Promise<void> {
    
     expect(this.dueToday).toBeVisible()
     expect(this.dueToday).toHaveText(expecteDueToday)
  }

}