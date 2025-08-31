import { mainScreen, profile, logOutScreen } from '../screenObjects/locators.js';

describe('Logout Test', () => {
    it('should log out from the app', async () => {
        // Click on profile icon
        const home = await $(mainScreen.home);
        await home.waitForDisplayed({ timeout: 10000 });
        await home.click();

        const profileIcon = await $(mainScreen.profile);
        await profileIcon.waitForDisplayed({ timeout: 10000 });
        await profileIcon.click();

        // Wait for trader element to be visible
        const traderEl = await $(profile.trader);
        await traderEl.waitForDisplayed({ timeout: 10000 });

        // Scroll to sign out button
        const signOutBtn = await $(profile.signOut);
        await browser.execute('mobile: scroll', {strategy: 'accessibility id', selector: 'Sign Out'});
        await signOutBtn.waitForDisplayed({ timeout: 10000 });
        await signOutBtn.click();

        // Wait for log out confirmation and press it
        const logOutConfirm = await $(logOutScreen.logOut);
        await logOutConfirm.waitForDisplayed({ timeout: 10000 });
        await logOutConfirm.click();
    });
});
