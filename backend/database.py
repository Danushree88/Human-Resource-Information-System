import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "hris.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    db = get_db()

    db.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            name        TEXT NOT NULL,
            email       TEXT UNIQUE NOT NULL,
            role        TEXT NOT NULL CHECK(role IN ('employee','manager','hr')),
            department  TEXT NOT NULL,
            manager_id  INTEGER REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS leave_requests (
            id               INTEGER PRIMARY KEY AUTOINCREMENT,
            employee_id      INTEGER NOT NULL REFERENCES users(id),
            leave_type       TEXT NOT NULL,
            start_date       TEXT NOT NULL,
            end_date         TEXT NOT NULL,
            days             INTEGER NOT NULL,
            reason           TEXT NOT NULL,
            status           TEXT NOT NULL DEFAULT 'pending'
                             CHECK(status IN ('pending','approved','rejected')),
            reviewed_by      INTEGER REFERENCES users(id),
            reviewer_comment TEXT,
            reviewed_at      TEXT,
            created_at       TEXT NOT NULL DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS leave_balances (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            employee_id INTEGER NOT NULL REFERENCES users(id),
            leave_type  TEXT NOT NULL,
            allocated   INTEGER NOT NULL,
            used        INTEGER NOT NULL DEFAULT 0,
            remaining   INTEGER NOT NULL,
            UNIQUE(employee_id, leave_type)
        );
    """)

    # Seed only if users table is empty
    count = db.execute("SELECT COUNT(*) FROM users").fetchone()[0]
    if count == 0:
        _seed(db)

    db.commit()
    db.close()


def _seed(db):
    # HR
    db.execute(
        "INSERT INTO users (name, email, role, department) VALUES (?,?,?,?)",
        ("Priya Menon", "priya@acme.com", "hr", "Human Resources"),
    )
    hr_id = db.execute("SELECT last_insert_rowid()").fetchone()[0]

    # Manager
    db.execute(
        "INSERT INTO users (name, email, role, department, manager_id) VALUES (?,?,?,?,?)",
        ("Arjun Sharma", "arjun@acme.com", "manager", "Engineering", hr_id),
    )
    mgr_id = db.execute("SELECT last_insert_rowid()").fetchone()[0]

    # Employees
    employees = [
        ("Danushree R",  "danushree@acme.com",  "Engineering"),
        ("Kiran Patel",  "kiran@acme.com",       "Engineering"),
        ("Meena Iyer",   "meena@acme.com",       "Engineering"),
    ]
    emp_ids = []
    for name, email, dept in employees:
        db.execute(
            "INSERT INTO users (name, email, role, department, manager_id) VALUES (?,?,?,?,?)",
            (name, email, "employee", dept, mgr_id),
        )
        emp_ids.append(db.execute("SELECT last_insert_rowid()").fetchone()[0])

    # Leave balances for employees
    leave_types = [
        ("casual",    12, 12),
        ("sick",       8,  8),
        ("earned",    15, 15),
        ("maternity",  0,  0),  # will be 0 for demo
    ]
    for emp_id in emp_ids:
        for lt, alloc, remaining in leave_types:
            db.execute(
                "INSERT INTO leave_balances (employee_id, leave_type, allocated, used, remaining) VALUES (?,?,?,?,?)",
                (emp_id, lt, alloc, 0, remaining),
            )

    # Seed a few past requests for context
    past = [
        (emp_ids[0], "casual",  "2025-12-20", "2025-12-22", 3, "Family event",       "approved", mgr_id, "Enjoy!", "2025-12-18T10:00:00"),
        (emp_ids[1], "sick",    "2026-01-05", "2026-01-06", 2, "Fever",               "approved", mgr_id, "Get well soon", "2026-01-04T09:00:00"),
        (emp_ids[2], "earned",  "2026-02-10", "2026-02-14", 5, "Vacation",            "rejected", mgr_id, "Critical sprint", "2026-02-08T11:00:00"),
        (emp_ids[0], "casual",  "2026-03-28", "2026-03-29", 2, "Personal work",       "pending",  None,   None,              None),
        (emp_ids[1], "sick",    "2026-03-31", "2026-03-31", 1, "Not feeling well",    "pending",  None,   None,              None),
    ]
    for row in past:
        db.execute(
            """INSERT INTO leave_requests
               (employee_id, leave_type, start_date, end_date, days, reason, status, reviewed_by, reviewer_comment, reviewed_at)
               VALUES (?,?,?,?,?,?,?,?,?,?)""",
            row,
        )
        # Deduct used balances for approved ones
        emp_id, lt, _, _, days, _, status, *_ = row
        if status == "approved":
            db.execute(
                "UPDATE leave_balances SET used = used+?, remaining = remaining-? WHERE employee_id=? AND leave_type=?",
                (days, days, emp_id, lt),
            )

    print("✅ Database seeded successfully.")
