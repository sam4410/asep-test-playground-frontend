import streamlit as st
import pandas as pd
import plotly.express as px
from db import get_connection

def load_data():
    """Load reminders data from the database."""
    conn = get_connection()
    query = "SELECT * FROM reminders;"
    df = pd.read_sql(query, conn)
    conn.close()
    return df

def display_metrics(df):
    """Display metrics on the dashboard."""
    total_reminders = df.shape[0]
    st.metric(label="Total Reminders", value=total_reminders)

    if total_reminders > 0:
        reminders_by_relationship = df['client_relationship'].value_counts()
        st.metric(label="Unique Clients", value=len(reminders_by_relationship))

def display_chart(df):
    """Display a chart of reminders by client relationship."""
    if not df.empty:
        fig = px.histogram(df, x='client_relationship', title='Reminders by Client Relationship')
        st.plotly_chart(fig)

def main():
    st.title("Freelancer Reminder Dashboard")
    st.subheader("Overview of Your Reminders")

    df = load_data()
    display_metrics(df)
    display_chart(df)

if __name__ == "__main__":
    main()
