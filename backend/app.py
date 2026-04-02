from flask import Flask, jsonify, request
from flask_cors import CORS
from database import init_db, get_db
from datetime import datetime

app = Flask(__name__)
CORS(app)

init_db()

# ── Auth (simplified: role passed as header) ─────────────────────────────────
def current_user():
    """Read X-User-Id and X-User-Role from request headers (demo auth)."""
    return {
        "id": int(request.headers.get("X-User-Id", 1)),
        "role": request.headers.get("X-User-Role", "employee"),
        "name": request.headers.get("X-User-Name", "Demo User"),
    }


# ── Leave Requests ────────────────────────────────────────────────────────────

@app.route("/api/leave/requests", methods=["GET"])
def get_leave_requests():
    """
    Employee  → their own requests only
    Manager   → requests from their team (employees)
    HR        → all requests
    """
    user = current_user()
    db = get_db()

    if user["role"] == "employee":
        rows = db.execute(
            """SELECT lr.*, u.name as employee_name, u.department
               FROM leave_requests lr
               JOIN users u ON lr.employee_id = u.id
               WHERE lr.employee_id = ?
               ORDER BY lr.created_at DESC""",
            (user["id"],),
        ).fetchall()
    elif user["role"] == "manager":
        rows = db.execute(
            """SELECT lr.*, u.name as employee_name, u.department
               FROM leave_requests lr
               JOIN users u ON lr.employee_id = u.id
               WHERE u.manager_id = ?
               ORDER BY lr.created_at DESC""",
            (user["id"],),
        ).fetchall()
    else:  # hr
        rows = db.execute(
            """SELECT lr.*, u.name as employee_name, u.department
               FROM leave_requests lr
               JOIN users u ON lr.employee_id = u.id
               ORDER BY lr.created_at DESC"""
        ).fetchall()

    return jsonify([dict(r) for r in rows])


@app.route("/api/leave/requests", methods=["POST"])
def create_leave_request():
    """Employee submits a new leave request."""
    user = current_user()
    if user["role"] != "employee":
        return jsonify({"error": "Only employees can apply for leave"}), 403

    data = request.json
    required = ["leave_type", "start_date", "end_date", "reason"]
    if not all(k in data for k in required):
        return jsonify({"error": f"Missing fields: {required}"}), 400

    # Calculate business days
    start = datetime.strptime(data["start_date"], "%Y-%m-%d")
    end = datetime.strptime(data["end_date"], "%Y-%m-%d")
    if end < start:
        return jsonify({"error": "end_date must be after start_date"}), 400

    days = (end - start).days + 1

    db = get_db()

    # Check leave balance
    balance = db.execute(
        "SELECT * FROM leave_balances WHERE employee_id = ? AND leave_type = ?",
        (user["id"], data["leave_type"]),
    ).fetchone()

    if not balance:
        return jsonify({"error": f"No balance found for {data['leave_type']}"}), 400
    if balance["remaining"] < days:
        return jsonify(
            {"error": f"Insufficient balance. You have {balance['remaining']} days left."}
        ), 400

    db.execute(
        """INSERT INTO leave_requests
           (employee_id, leave_type, start_date, end_date, days, reason, status)
           VALUES (?, ?, ?, ?, ?, ?, 'pending')""",
        (user["id"], data["leave_type"], data["start_date"], data["end_date"], days, data["reason"]),
    )
    db.commit()

    return jsonify({"message": "Leave request submitted successfully", "days": days}), 201


@app.route("/api/leave/requests/<int:request_id>/action", methods=["PUT"])
def action_leave_request(request_id):
    """Manager or HR approves / rejects a request."""
    user = current_user()
    if user["role"] == "employee":
        return jsonify({"error": "Employees cannot approve requests"}), 403

    data = request.json
    action = data.get("action")  # "approved" | "rejected"
    comment = data.get("comment", "")

    if action not in ("approved", "rejected"):
        return jsonify({"error": "action must be 'approved' or 'rejected'"}), 400

    db = get_db()
    req = db.execute("SELECT * FROM leave_requests WHERE id = ?", (request_id,)).fetchone()
    if not req:
        return jsonify({"error": "Request not found"}), 404
    if req["status"] != "pending":
        return jsonify({"error": "Only pending requests can be actioned"}), 400

    db.execute(
        """UPDATE leave_requests
           SET status = ?, reviewed_by = ?, reviewer_comment = ?, reviewed_at = ?
           WHERE id = ?""",
        (action, user["id"], comment, datetime.utcnow().isoformat(), request_id),
    )

    # Deduct balance only on approval
    if action == "approved":
        db.execute(
            """UPDATE leave_balances
               SET used = used + ?, remaining = remaining - ?
               WHERE employee_id = ? AND leave_type = ?""",
            (req["days"], req["days"], req["employee_id"], req["leave_type"]),
        )

    db.commit()
    return jsonify({"message": f"Request {action} successfully"})


# ── Leave Balances ────────────────────────────────────────────────────────────

@app.route("/api/leave/balances", methods=["GET"])
def get_balances():
    user = current_user()
    db = get_db()

    employee_id = request.args.get("employee_id", user["id"])

    # Employees can only see their own balance
    if user["role"] == "employee":
        employee_id = user["id"]

    rows = db.execute(
        "SELECT * FROM leave_balances WHERE employee_id = ?", (employee_id,)
    ).fetchall()
    return jsonify([dict(r) for r in rows])


# ── Users (for dropdowns etc.) ────────────────────────────────────────────────

@app.route("/api/users", methods=["GET"])
def get_users():
    db = get_db()
    rows = db.execute("SELECT id, name, role, department FROM users").fetchall()
    return jsonify([dict(r) for r in rows])


@app.route("/api/users/<int:user_id>", methods=["GET"])
def get_user(user_id):
    db = get_db()
    row = db.execute("SELECT id, name, role, department FROM users WHERE id = ?", (user_id,)).fetchone()
    if not row:
        return jsonify({"error": "User not found"}), 404
    return jsonify(dict(row))


# ── Stats (dashboard summary) ─────────────────────────────────────────────────

@app.route("/api/leave/stats", methods=["GET"])
def get_stats():
    user = current_user()
    db = get_db()

    if user["role"] == "employee":
        pending = db.execute(
            "SELECT COUNT(*) as c FROM leave_requests WHERE employee_id = ? AND status = 'pending'",
            (user["id"],)
        ).fetchone()["c"]
        approved = db.execute(
            "SELECT COUNT(*) as c FROM leave_requests WHERE employee_id = ? AND status = 'approved'",
            (user["id"],)
        ).fetchone()["c"]
        return jsonify({"pending": pending, "approved": approved})

    elif user["role"] == "manager":
        pending = db.execute(
            """SELECT COUNT(*) as c FROM leave_requests lr
               JOIN users u ON lr.employee_id = u.id
               WHERE u.manager_id = ? AND lr.status = 'pending'""",
            (user["id"],)
        ).fetchone()["c"]
        total_team = db.execute(
            "SELECT COUNT(*) as c FROM users WHERE manager_id = ?", (user["id"],)
        ).fetchone()["c"]
        return jsonify({"pending_approvals": pending, "team_size": total_team})

    else:  # hr
        stats = db.execute(
            """SELECT status, COUNT(*) as count
               FROM leave_requests GROUP BY status"""
        ).fetchall()
        return jsonify({row["status"]: row["count"] for row in stats})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
