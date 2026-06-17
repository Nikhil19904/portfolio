import express from "express";

import { addContact } from "../controllers/contactControllers.js";

import { validateContact } from "../middleware/validateContact.js";

const router = express.Router();

router.post(
  "/contact",

  validateContact,

  addContact,
);

export default router;
