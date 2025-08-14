import express from "express";
import {
  registerUser,
  loginUser,
  getAllUsers,
  deleteUser,
  updateUser,
} from "../controller/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getall", getAllUsers);
router.delete("/:id", deleteUser); // 🗑 Supprimer
router.put("/:id", updateUser);

export default router;
