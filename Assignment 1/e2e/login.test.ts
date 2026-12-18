import { test, expect } from '@playwright/test';

test( 'valid login', async ( { page } ) => {
    await page.goto( 'https://nextjs-dashboard-fernoe1.vercel.app/login' );

    await page.getByLabel( 'Email' ).fill( 'user@nextmail.com' );

    await page.getByLabel( 'Password' ).fill( '123456' );

    await page.getByRole( 'button', { name: 'Log in' } ).click();

    await expect( page ).toHaveTitle( 'Overview | Acme Dashboard' );
} );
 
test( 'invalid login', async ( { page } ) => {
    await page.goto( 'https://nextjs-dashboard-fernoe1.vercel.app/login' );

    await page.getByLabel( 'Email' ).fill( 'krutoytemirlan2007@gmail.com' );

    await page.getByLabel( 'Password' ).fill( '123456' );

    await page.getByRole( 'button', { name: 'Log in' } ).click();

    await expect( page.getByText( 'Invalid Credentials.') ).toBeVisible();
} );