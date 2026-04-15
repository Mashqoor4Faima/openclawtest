# NL2SQL Demo

Small demo app that converts a few natural-language questions into SQL for a dummy SQLite dataset.

## Features
- Frontend with visible dummy data
- Flask backend API
- SQLite database engine
- Generated SQL shown to the user
- Query results displayed in-table

## Setup

```bash
pip install -r requirements.txt
python init_db.py
python app.py
```

Then open: http://127.0.0.1:5000

## Example questions
- show all employees
- list employees in engineering
- show employees in delhi
- employees with salary greater than 90000
- average salary by department
- count employees by city
- show all active projects
- projects with budget greater than 100000
- list projects owned by employee 3

## Dummy schema

### employees
- id
- name
- department
- city
- salary
- experience_years

### projects
- id
- project_name
- department
- budget
- status
- owner_id
