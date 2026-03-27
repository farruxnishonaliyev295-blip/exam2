import { Router } from "express";
import { createLikes, deleteLikes } from "../controllers/likes.controller.js";

const likesRouter =Router()

likesRouter
    .post("/posts/:id/like",createLikes)
    .delete("/posts/:id/like",deleteLikes)

export default likesRouter;