import { test } from '@playwright/test';

test( 'book a flight', async ( { page } ) => {
    await page.goto( 'https://vietjetqazaqstan.kz/en' );
    
    await page
        .locator( 'xpath=/html/body/main/div/div[2]/div[1]/div[2]/div/form/div[3]/div/select' )
        .selectOption( 'ow' );

    await page
        .locator( 'xpath=/html/body/main/div/div[2]/div[1]/div[2]/div/form/div[1]/div[1]/div[1]/div[1]/input' )
        .fill( 'Astana' );

    await page
        .locator( 'xpath=/html/body/main/div/div[2]/div[1]/div[2]/div/form/div[1]/div[3]/div[1]/div[1]/input' )
        .fill( 'Aktobe' )

    await page
        .locator( 'xpath=/html/body/main/div/div[2]/div[1]/div[2]/div/form/div[2]/div/span/input' )
        .click();

    await page
        .locator( '.calendar' )
        .first().waitFor( { state: 'visible' } );
    
    await page
        .locator( '.cell:not(.disabled):not(.befortoday):not(.notavailable)' )
        .first().click();

    await page
        .locator( 'xpath=/html/body/main/div/div[2]/div[1]/div[2]/div/form/div[9]/button' )
        .click();

    await page
        .locator( 'xpath=/html/body/app-root/app-flight-search-results/div[1]/div/div/div/app-journey-selection/section/div[3]/app-journey-fares-list/div/app-journey-fares-item/div/app-journey-fare-options/section/div[2]/section/app-journey-fare-option-summary[1]/button' )
        .first().click();

    await page
        .locator( 'xpath=/html/body/app-root/app-flight-search-results/div[2]/div/div/div/button[2]' )
        .click();

    // await page.pause();
} );