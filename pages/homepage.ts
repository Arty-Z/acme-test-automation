

import { expect, Locator, Page } from '@playwright/test'

export class HomePage {
  readonly customerName: Locator

  constructor(page: Page) {
    this.customerName = page.locator('.logged-user-name')
  }

  async validateCurrentCustomer(expectedCustomer: string): Promise<void> {
    
    await expect(this.customerName).toBeVisible()
    await expect(this.customerName).toHaveText(expectedCustomer)
  }
}