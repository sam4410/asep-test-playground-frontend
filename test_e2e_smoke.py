    # Basic sanity check that the response contains expected content.
    # The root endpoint returns a JSON payload with a descriptive message.
    # Verify that this message is present in the response.
    expected_phrase = "feedback management platform api"
    assert expected_phrase in response.text.lower(), (
        f"Expected response to contain '{expected_phrase}', got: {response.text}"
    )
