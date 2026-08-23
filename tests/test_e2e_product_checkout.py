import os
import pytest
from playwright.sync_api import Page, sync_playwright

BASE_URL = os.environ.get("BASE_URL", "http://127.0.0.1:8000")

@pytest.fixture(scope="session")
def page():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=False)
        page = browser.new_page()
        yield page
        page.close()
        browser.close()

def test_product_browsing_and_checkout(page: Page):
    # Navigate to the product browsing page
    page.goto(f"{BASE_URL}/")
    
    # Check if products are displayed
    assert page.locator('.product-card').count() > 0, "No products found"

    # Add the first product to the cart
    first_product = page.locator('.product-card').nth(0)
    product_name = first_product.locator('.product-title').inner_text()
    product_price = first_product.locator('.product-price').inner_text()
    first_product.locator('button').click()

    # Navigate to the checkout page
    page.goto(f"{BASE_URL}/checkout.html")

    # Verify the product is in the checkout list
    assert page.locator('#checkout-list .checkout-item').count() == 1, "Checkout list should have one item"
    assert product_name in page.locator('#checkout-list').inner_text(), "Product name not found in checkout"
    assert product_price in page.locator('#checkout-list').inner_text(), "Product price not found in checkout"

    # Complete the checkout
    page.locator('#checkout-button').click()

    # Verify checkout success message
    assert page.locator('text=Checkout successful').is_visible(), "Checkout success message not displayed"
    assert page.locator('#total-price').inner_text() != "", "Total price should be displayed"
    
    # Verify the cart is cleared
    assert page.locator('#checkout-list .checkout-item').count() == 0, "Checkout list should be empty after checkout"
    
    # Optionally, verify the total price is correct
    # total_price = float(product_price.replace('$', '')) * 1  # Assuming quantity of 1
    # assert page.locator('#total-price').inner_text() == f"Total: ${total_price:.2f}", "Total price is incorrect"