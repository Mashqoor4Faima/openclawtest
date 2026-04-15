from __future__ import annotations

import re
import sqlite3
from pathlib import Path
from typing import Any

from flask import Flask, jsonify, render_template, request

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "company.db"

app = Flask(__name__)

SCHEMA_INFO = {
    "employees": ["id", "name", "department", "city", "salary", "experience_years"],
    "projects": ["id", "project_name", "department", "budget", "status", "owner_id"],
}

EXAMPLES = [
    "show all employees",
    "list employees in engineering",
    "show employees in delhi",
    "employees with salary greater than 90000",
    "average salary by department",
    "count employees by city",
    "show all active projects",
    "projects with budget greater than 100000",
    "list projects owned by employee 3",
]


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def fetch_preview() -> dict[str, list[dict[str, Any]]]:
    data: dict[str, list[dict[str, Any]]] = {}
    with get_connection() as conn:
        for table in ("employees", "projects"):
            rows = conn.execute(f"SELECT * FROM {table} LIMIT 10").fetchall()
            data[table] = [dict(row) for row in rows]
    return data


def nl_to_sql(question: str) -> str:
    q = question.strip().lower()
    if not q:
        raise ValueError("Please enter a question.")

    if "average salary by department" in q:
        return (
            "SELECT department, ROUND(AVG(salary), 2) AS average_salary "
            "FROM employees GROUP BY department ORDER BY average_salary DESC;"
        )

    if "count employees by city" in q:
        return "SELECT city, COUNT(*) AS employee_count FROM employees GROUP BY city ORDER BY employee_count DESC;"

    if "all employees" in q or q == "show employees" or q == "list employees":
        return "SELECT * FROM employees ORDER BY id;"

    salary_match = re.search(r"salary (?:greater than|above|over) (\d+)", q)
    if salary_match:
        amount = salary_match.group(1)
        return f"SELECT * FROM employees WHERE salary > {amount} ORDER BY salary DESC;"

    exp_match = re.search(r"experience (?:greater than|above|over) (\d+)", q)
    if exp_match:
        years = exp_match.group(1)
        return f"SELECT * FROM employees WHERE experience_years > {years} ORDER BY experience_years DESC;"

    dept_match = re.search(r"employees (?:in|from) ([a-z ]+)", q)
    if dept_match:
        value = dept_match.group(1).strip().title()
        # Heuristic: if it matches a known department, use department, else city.
        departments = {"Engineering", "Data Science", "Finance", "Marketing", "Operations"}
        if value in departments:
            return f"SELECT * FROM employees WHERE department = '{value}' ORDER BY id;"
        return f"SELECT * FROM employees WHERE city = '{value}' ORDER BY id;"

    city_match = re.search(r"employees in ([a-z ]+)", q)
    if city_match:
        city = city_match.group(1).strip().title()
        return f"SELECT * FROM employees WHERE city = '{city}' ORDER BY id;"

    if "all projects" in q or q == "show projects" or q == "list projects":
        return "SELECT * FROM projects ORDER BY id;"

    if "active projects" in q:
        return "SELECT * FROM projects WHERE status = 'Active' ORDER BY budget DESC;"

    budget_match = re.search(r"budget (?:greater than|above|over) (\d+)", q)
    if budget_match:
        amount = budget_match.group(1)
        return f"SELECT * FROM projects WHERE budget > {amount} ORDER BY budget DESC;"

    owner_match = re.search(r"projects owned by employee (\d+)", q)
    if owner_match:
        owner_id = owner_match.group(1)
        return f"SELECT * FROM projects WHERE owner_id = {owner_id} ORDER BY id;"

    status_match = re.search(r"projects with status ([a-z ]+)", q)
    if status_match:
        status = status_match.group(1).strip().title()
        return f"SELECT * FROM projects WHERE status = '{status}' ORDER BY id;"

    raise ValueError(
        "I could not map that question to the dummy schema. Try one of the example prompts shown on the page."
    )


@app.route("/")
def index() -> str:
    return render_template(
        "index.html",
        schema=SCHEMA_INFO,
        preview=fetch_preview(),
        examples=EXAMPLES,
    )


@app.post("/api/query")
def run_query():
    payload = request.get_json(silent=True) or {}
    question = payload.get("question", "")

    try:
        sql = nl_to_sql(question)
        with get_connection() as conn:
            rows = conn.execute(sql).fetchall()
        return jsonify({"question": question, "sql": sql, "rows": [dict(row) for row in rows]})
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    except sqlite3.Error as exc:
        return jsonify({"error": f"Database error: {exc}"}), 500


if __name__ == "__main__":
    app.run(debug=True)
