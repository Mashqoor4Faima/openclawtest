import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "company.db"

employees = [
    (1, "Aarav Mehta", "Engineering", "Bangalore", 125000, 7),
    (2, "Sara Khan", "Data Science", "Delhi", 118000, 6),
    (3, "Rohan Gupta", "Finance", "Mumbai", 98000, 5),
    (4, "Neha Sharma", "Marketing", "Delhi", 87000, 4),
    (5, "Ishita Rao", "Engineering", "Hyderabad", 132000, 8),
    (6, "Kabir Singh", "Operations", "Pune", 76000, 3),
    (7, "Zoya Ali", "Data Science", "Bangalore", 128000, 7),
    (8, "Dev Patel", "Engineering", "Delhi", 110000, 5),
]

projects = [
    (1, "GenAI Knowledge Assistant", "Engineering", 150000, "Active", 1),
    (2, "Spend Analytics Copilot", "Data Science", 120000, "Active", 2),
    (3, "Risk Monitoring Dashboard", "Finance", 85000, "Planned", 3),
    (4, "Campaign Insight Engine", "Marketing", 95000, "Active", 4),
    (5, "Ops Automation Bot", "Operations", 65000, "Completed", 6),
    (6, "LLM Evaluation Suite", "Engineering", 140000, "Active", 5),
]

with sqlite3.connect(DB_PATH) as conn:
    cursor = conn.cursor()

    cursor.execute("DROP TABLE IF EXISTS projects")
    cursor.execute("DROP TABLE IF EXISTS employees")

    cursor.execute(
        """
        CREATE TABLE employees (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            department TEXT NOT NULL,
            city TEXT NOT NULL,
            salary INTEGER NOT NULL,
            experience_years INTEGER NOT NULL
        )
        """
    )

    cursor.execute(
        """
        CREATE TABLE projects (
            id INTEGER PRIMARY KEY,
            project_name TEXT NOT NULL,
            department TEXT NOT NULL,
            budget INTEGER NOT NULL,
            status TEXT NOT NULL,
            owner_id INTEGER NOT NULL,
            FOREIGN KEY(owner_id) REFERENCES employees(id)
        )
        """
    )

    cursor.executemany("INSERT INTO employees VALUES (?, ?, ?, ?, ?, ?)", employees)
    cursor.executemany("INSERT INTO projects VALUES (?, ?, ?, ?, ?, ?)", projects)
    conn.commit()

print(f"Database created at {DB_PATH}")
