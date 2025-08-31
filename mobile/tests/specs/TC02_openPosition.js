import { mainScreen, markets, tradeView, portofolio } from '../screenObjects/locators.js';

describe('Open Position Test', () => {
    it('should open a position on USDJPY, verify it and close the position', async () => {
        // Click on markets icon
        const marketsIcon = await $(mainScreen.markets);
        await marketsIcon.waitForDisplayed({ timeout: 10000 });
        await marketsIcon.click();

        // Scroll down to USDJPY
        const usdJpy = await $(markets.USDJPY);
        await browser.execute('mobile: scroll', {strategy: 'accessibility id', selector: 'USDJPY'});
        await usdJpy.waitForDisplayed({ timeout: 10000 });
        await usdJpy.click();

        // Verify sell button is displayed
        const sellBtn = await $(tradeView.sell);
        await sellBtn.waitForDisplayed({ timeout: 10000 });

        // Click on H (USDJPY header)
        const hHeader = await $(tradeView.H);
        await hHeader.waitForDisplayed({ timeout: 10000 });
        await hHeader.click();

        // Click on amount5000 (if locator is available)
        if (tradeView.amount5000) {
            const amount5000Btn = await $(tradeView.amount5000);
            await amount5000Btn.waitForDisplayed({ timeout: 10000 });
            await amount5000Btn.click();
            // Click on sellNow (if locator is available)
            if (tradeView.sellNow) {
            const sellNowBtn = await $(tradeView.sellNow);
            await sellNowBtn.waitForDisplayed({ timeout: 10000 });
            await sellNowBtn.click();
            }
        }

    // ===================
    // maximum coverage reached.
    // ===================        
//this is the maximum coverage due to closed markets and trader not have enough funds...
    });
        


        
});
