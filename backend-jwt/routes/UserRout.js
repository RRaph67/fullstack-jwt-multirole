import express from "express"
import { getUser, getUserById, createUser, updateUserId, deleteUserId } from "../controller/UserCont.js"
import { verifyToken, adminOnly } from "../middleware/VerifyToken.js"

const router = express.Router()

router.get("/users", verifyToken, getUser)
router.get("/users/:id", verifyToken, adminOnly, getUserById)
router.post("/users", verifyToken, adminOnly, createUser)
router.patch("/users/:id", verifyToken, adminOnly, updateUserId)
router.delete("/users/:id", verifyToken, adminOnly, deleteUserId)

export default router
