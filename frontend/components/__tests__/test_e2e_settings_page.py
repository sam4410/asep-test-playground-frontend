import os
import pytest
from playwright.sync_api import Page, sync_playwright

@pytest.fixture(scope="session")
def playwright():
    with sync_playwright() as p:
        yield p

@pytest.mark.parametrize("theme", ["light", "dark", "system"])
def test_settings_page(playwright, theme: str):
    base_url = os.environ.get("BASE_URL", "http://127.0.0.1:8000")
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto(f"{base_url}/settings")

    # Check loading state
    page.wait_for_selector("text=Loading settings…")

    # Simulate successful settings load
    page.wait_for_selector("text=Settings")
    
    # Check default theme
    theme_selector = page.locator("select#theme")
    assert theme_selector.input_value() == "light"  # Assuming default is light

    # Change theme
    theme_selector.select_option(theme)
    assert theme_selector.input_value() == theme

    # Simulate saving settings
    page.click("text=Save")  # Assuming there's a save button
    
    # Check for success message (if any)
    page.wait_for_selector("text=Settings saved successfully")  # Adjust based on actual success message

    # Reset settings
    page.click("text=Reset")
    page.wait_for_selector("text=Settings reset to default")  # Adjust based on actual reset message

    # Verify reset
    assert theme_selector.input_value() == "light"  # Assuming reset returns to light theme
    browser.close()