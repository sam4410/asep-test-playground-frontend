import os
import pytest
from playwright.async_api import Page, async_playwright
import asyncio

BASE_URL = os.environ.get("BASE_URL", "http://127.0.0.1:8000")

@pytest.fixture(scope="session")
async def page():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=False)
        page = await browser.new_page()
        yield page
        await page.close()
        await browser.close()

@pytest.mark.asyncio
async def test_create_and_display_task(page: Page):
    # Navigate to the task management page
    await page.goto(f"{BASE_URL}/")

    # Fill in the task form
    await page.fill('#task-title', 'E2E Test Task')
    await page.fill('#task-description', 'This task is created for E2E testing.')
    await page.fill('#task-assignee', '1')  # Assuming user with ID 1 exists
    
    # Submit the form
    await page.click('button[type="submit"]')

    # Verify the task is displayed in the tasks container
    await page.wait_for_selector('.task')
    task_titles = page.locator('.task h3')
    assert await task_titles.count() > 0, "No tasks found after creation"
    assert await task_titles.nth(0).inner_text() == 'E2E Test Task', "Task title does not match"

    # Verify the task description
    task_descriptions = await page.locator('.task p').nth(0)
    assert await task_descriptions.inner_text() == 'This task is created for E2E testing.', "Task description does not match"

    # Verify the task assignee (assuming assignee ID is displayed)
    task_assignee = await page.locator('.task p').nth(1)
    assert 'Assigned to: 1' in await task_assignee.inner_text(), "Task assignee does not match"