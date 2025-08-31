describe('Simple Appium Test', () => {
    it('should open the app, tap Sign in, and log in', async () => {
        // Import locators
        const { welcomeScreenLocators, loginScreen, mainScreen } = await import('../screenObjects/locators.js');

        // Wait for the Sign in button
        const signInButton = await $(welcomeScreenLocators.signInButton);
        await signInButton.waitForDisplayed({ timeout: 10000 });
        
        await signInButton.click();

        // Wait for login screen to be visible
        await expect($(loginScreen.singInTxt)).toBeDisplayed({ timeout: 15000 });

        // Wait for email input to be displayed (increase timeout)
        await $(loginScreen.loginEmail).waitForDisplayed({ timeout: 10000 });

    // Import credentials
    const { credentials } = await import('../screenObjects/credentials.js');
    // Fill in email and password
    await $(loginScreen.loginEmail).setValue(credentials.email);
    await $(loginScreen.loginPassword).setValue(credentials.password);
        

        // Press the login button
        const loginBtn = await $(loginScreen.loginButton);
        await loginBtn.click();
       
    // Verify profile and totalPnL are displayed on the main screen
   
    await $(mainScreen.profile).waitForDisplayed({ timeout: 15000 });
    await expect($(mainScreen.profile)).toBeDisplayed();
    });
});
