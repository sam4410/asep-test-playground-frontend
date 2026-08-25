import streamlit as st
import pandas as pd
from db import get_connection

def add_reminder(client_name, client_relationship, reminder_message):
    """Add a reminder to the database."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO reminders (client_name, client_relationship, reminder_message)
        VALUES (?, ?, ?)
    ''', (client_name, client_relationship, reminder_message))
    conn.commit()
    conn.close()

def load_reminders():
    """Load reminders data from the database."""
    conn = get_connection()
    query = "SELECT * FROM reminders;"
    df = pd.read_sql(query, conn)
    conn.close()
    return df

def display_reminders(df):
    """Display reminders in a table."""
    st.subheader("Your Reminders")
    st.table(df)

def main():
    st.title("Automated Reminder Tool")
    st.subheader("Add a New Reminder")

    client_name = st.text_input("Client Name")
    client_relationship = st.selectbox("Client Relationship", ["New", "Regular", "VIP"])
    reminder_message = st.text_area("Reminder Message")

    if st.button("Add Reminder"):
        if client_name and reminder_message:
            add_reminder(client_name, client_relationship, reminder_message)
            st.success("Reminder added successfully!")
        else:
            st.error("Please fill in all fields.")

    st.subheader("Existing Reminders")
    reminders_df = load_reminders()
    display_reminders(reminders_df)

if __name__ == "__main__":
    main()