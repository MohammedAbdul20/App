CREATE OR REPLACE PROCEDURE insert_applicant(
    p_name VARCHAR not NULL,
    p_email VARCHAR UNIQUE not null,
    p_phone VARCHAR,
    p_status VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO applicant (name, email, phone, status)
    VALUES (p_name, p_email, p_phone, p_status);
END;
$$;



CREATE OR REPLACE PROCEDURE delete_applicant(
    p_id INT
)
LANGUAGE plpgsql
AS $$
BEGIN
    DELETE FROM applicant
    WHERE id = p_id;
END;
$$;


CREATE OR REPLACE PROCEDURE get_all_applicants(
    INOUT ref REFCURSOR
)
LANGUAGE plpgsql
AS $$
BEGIN
    OPEN ref FOR
    SELECT * FROM applicant ORDER BY created_at DESC;
END;
$$;

CREATE OR REPLACE PROCEDURE get_applicant_by_id(
    p_id INT,
    INOUT ref REFCURSOR
)
LANGUAGE plpgsql
AS $$
BEGIN
    OPEN ref FOR
    SELECT * FROM applicant WHERE id = p_id;
END;
$$;

CREATE OR REPLACE PROCEDURE update_applicant(
    p_id INT,
    p_name VARCHAR,
    p_email VARCHAR,
    p_phone VARCHAR,
    p_status VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE applicants
    SET
        name = p_name,
        email = p_email,
        phone = p_phone,
        status = p_status
    WHERE id = p_id;
END;
$$;

CREATE OR REPLACE PROCEDURE delete_applicant(
    p_id INT
)
LANGUAGE plpgsql
AS $$
BEGIN
    DELETE FROM applicants WHERE id = p_id;
END;
$$;
