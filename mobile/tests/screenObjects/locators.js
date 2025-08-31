// Locators for mobile test cases

export const welcomeScreenLocators = {
    signInButton: '~Sign in'
};

export const loginScreen = {
    singInTxt : 'android= new UiSelector().text("Sign in")',
    loginEmail : 'android= new UiSelector().resourceId("login_email_input")',
    loginPassword : 'android= new UiSelector().resourceId("login_password_input")',
    loginButton : 'android= new UiSelector().text("Continue")'
};

export const logOutScreen = {
    logOut : 'android= new UiSelector().text("Log out")'
};

//need to check
export const mainScreen = {
    portofolio: 'new UiSelector().text("Portfolio"))',
    profile : 'android= new UiSelector().className("android.widget.ImageView").instance(0)',
    totalPnL : 'android= new UiSelector().text("Total PnL")',
    markets : 'android= new UiSelector().text("Markets")',
    home : 'android= new UiSelector().text("Home")'
};

export const profile = {
    trader : 'android= new UiSelector().text("Trader ")',
    backButtor : 'android= new UiSelector().className("android.widget.ImageView").instance(0)',
    signOut : 'android= new UiSelector().text("Sign Out")'
};

export const markets = {
    USDJPY : 'android= new UiSelector().text("USDJPY")'
};

export const tradeView = {
    H : 'android= new UiSelector().text("USDJPY")',
    sell : 'android= new UiSelector().resourceId("assetDetails_sell_button")',
    amount5000 : '', //not able to add due to closed markets
    sellNow : '' //not able to add due to closed markets
};

export const portofolio = { 
    portofolioAmount : 'android= new UiSelector().resourceId("portfolio_headerCard_title_text")'
};

