# app/services/applicant_service.py
from app.db.connections import get_connection

def get_applicant_by_id(applicant_id: int):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "SELECT * FROM get_applicant_by_id(%s)",
        (applicant_id,)
    )

    row = cur.fetchone()

    cur.close()
    conn.close()

    if row is None:
        return None

    return {
        "id": row[0],
        "name": row[1],
        "email": row[2],
        "phone": row[3],
        "status": row[4],
        "created_at": row[5],
    }

# def get_all_applicants():
#     conn = get_connection()
#     cur = conn.cursor()

#     cur.execute("SELECT * FROM applicant")
#     rows = cur.fetchall()

#     cur.close()
#     conn.close()

#     return rows

def get_all_applicants():
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("SELECT id, name, email, phone, status, created_at FROM applicant")
    rows = cur.fetchall()

    cur.close()
    conn.close()

    return [
        {
            "id": r[0],
            "name": r[1],
            "email": r[2],
            "phone": r[3],
            "status": r[4],
            "created_at": r[5],
        }
        for r in rows
    ]


def create_applicant(applicant):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "CALL insert_applicant(%s, %s, %s, %s)",
        (applicant.name, applicant.email, applicant.phone, applicant.status)
    )

    conn.commit()
    cur.close()
    conn.close()

def delete_applicant_by_id(applicant_id: int):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "CALL delete_applicant(%s)",
        (applicant_id,)
    )

    conn.commit()
    cur.close()
    conn.close()

def update_applicant(applicant_id: int, applicant):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        "CALL update_applicant(%s, %s, %s, %s, %s)",
        (
            applicant_id,
            applicant.name,
            applicant.email,
            applicant.phone,
            applicant.status
        )
    )

    conn.commit()
    cur.close()
    conn.close()

