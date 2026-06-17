import { createContact } from "../services/contactService.js";

import { sendEmail } from "../services/emailService.js";

export const addContact = async (req, res) => {
  try {
    await createContact(req.body);

    await sendEmail(req.body);

    res.status(201).json({
      message: "Contact saved & email sent",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
