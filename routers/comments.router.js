import { Router } from "express";
import { createComments, deleteComments, getPostsComments } from "../controllers/comments.controller.js";

const commentsRouter =Router()

commentsRouter
    .post("/comments",createComments)
    .get("/posts/:id/comments",getPostsComments)
    .delete("/comments/:id",deleteComments)

export default commentsRouter;