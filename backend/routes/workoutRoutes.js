import express from "express";
import { createWorkout,
    getWorkouts,
    getWorkout,
    deleteWorkout,
    updateWorkout
 } from "../controllers/workout.controller.js";

const router = express.Router();

router.get("/", getWorkouts);
router.post("/", createWorkout)
router.get("/:id", getWorkout)
router.patch("/:id", updateWorkout)
router.delete("/:id", deleteWorkout)

export default router;