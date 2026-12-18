import { test, expect } from '@playwright/test';

test( 'search for user that exists', async ( { page } ) => {
    await page.goto( 'https://nextjs-dashboard-fernoe1.vercel.app/login' );

    await page.getByLabel( 'Email' ).fill( 'user@nextmail.com' );

    await page.getByLabel( 'Password' ).fill( '123456' );

    await page.getByRole( 'button', { name: 'Log in' } ).click();

    await expect( page ).toHaveTitle( 'Overview | Acme Dashboard' );

    await page.locator( 'a[href="/dashboard/invoices"]' ).click();

    await expect( page ).toHaveTitle( 'Invoices | Acme Dashboard' );

    await page.getByPlaceholder( 'Search invoices...' ).fill( 'Evil Rabbit' );

    await expect( page ).toHaveURL( url => {
        return url.searchParams.get( 'query' ) === 'Evil Rabbit';
    } );

    await expect( page.locator( 'tr' ).filter( { hasText: 'evil@rabbit.com' } ).first() ).toBeVisible();
} );

test( 'search for user that does not exist', async ( { page } ) => {
    await page.goto( 'https://nextjs-dashboard-fernoe1.vercel.app/login' );

    await page.getByLabel( 'Email' ).fill( 'user@nextmail.com' );

    await page.getByLabel( 'Password' ).fill( '123456' );

    await page.getByRole( 'button', { name: 'Log in' } ).click();

    await expect( page ).toHaveTitle( 'Overview | Acme Dashboard' );

    await page.locator( 'a[href="/dashboard/invoices"]').click();

    await expect( page ).toHaveTitle( 'Invoices | Acme Dashboard' );

    await page.getByPlaceholder( 'Search invoices...' ).fill( 'Temirlan' );

    await expect( page ).toHaveURL( url => {
        return url.searchParams.get( 'query' ) === 'Temirlan';
    } );

    await expect( page.locator( 'tr' ) ).toHaveCount( 1 );
} );