import os
import pytest
from playwright.async_api import Page, async_playwright
import asyncio

@pytest.fixture(scope="session")
async def playwright():
    async with async_playwright() as p:
        yield p

@pytest.mark.parametrize("theme", ["light", "dark", "system"])
async def test_settings_page(playwright, theme: str):
    base_url = os.environ.get("BASE_URL", "http://127.0.0.1:8000")
    browser = await playwright.chromium.launch()
    page = await browser.new_page()
    await page.goto(f"{base_url}/settings")
    # Check loading state
    await page.wait_for_selector("text=Loading settings…")
    # Simulate successful settings load
    await page.wait_for_selector("text=Settings")
    
    # Check default theme
    theme_selector = page.locator("select#theme")
    assert await theme_selector.input_value() == "light"  # Assuming default is light
    # Change theme
    await theme_selector.select_option(theme)
    assert await theme_selector.input_value() == theme
    # Simulate saving settings
    await page.click("text=Save")  # Assuming there's a save button
    
    # Check for success message (if any)
    await page.wait_for_selector("text=Settings saved successfully")  # Adjust based on actual success message
    # Reset settings
    await page.click("text=Reset")
    await page.wait_for_selector("text=Settings reset to default")  # Adjust based on actual reset message
    # Verify reset
    assert await theme_selector.input_value() == "light"  # Assuming reset returns to light theme
    await browser.close()

@pytest.mark.parametrize("notifications", [False, True])
async def test_settings_page_notifications(playwright, notifications: bool):
    base_url = os.environ.get("BASE_URL", "http://127.0.0.1:8000")
    browser = await playwright.chromium.launch()
    page = await browser.new_page()
    await page.goto(f"{base_url}/settings")

    # Check loading state
    await page.wait_for_selector("text=Loading settings…")

    # Simulate successful settings load
    await page.wait_for_selector("text=Settings")

    # Check notifications toggle
    notifications_switch = page.locator("text=Enable Notifications:")
    assert await notifications_switch.is_checked() is False  # Assuming default is unchecked

    # Toggle notifications
    await notifications_switch.click()
    assert await notifications_switch.is_checked() is True

    # Simulate saving settings
    await page.click("text=Save")

    # Check for success message
    await page.wait_for_selector("text=Settings saved successfully")

    # Reset settings
    await page.click("text=Reset")
    await page.wait_for_selector("text=Settings reset to default")  # Adjust based on actual reset message
    await browser.close()    # Verify reset
    # Removed incorrect reference to theme_selector
    await browser.close()    # Check for success message
    await page.wait_for_selector("text=Settings saved successfully")

    # Reset settings
    await page.click("text=Reset")
    await page.wait_for_selector("text=Settings reset to default")  # Adjust based on actual reset message
    await browser.close()    # Verify reset
    assert theme_selector.input_value() == "light"  # Assuming reset returns to light theme
    browser.close()