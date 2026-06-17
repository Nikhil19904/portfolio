import pool from "../db/db.js";

export const createContact = async (data) => {
  const query = `

INSERT INTO contacts(name,email,message)

VALUES(?,?,?)

`;

  const result = await pool.query(
    query,

    [data.name, data.email, data.message],
  );

  return result;
};
