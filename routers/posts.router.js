import { Router } from "express";
import { createPosts, daletePosts, getAllPosts, getOnePost, updatePosts } from "../controllers/posts.controller.js";

const potssRouters = Router()

potssRouters
    .post("/posts", createPosts)
    .get("/posts", getAllPosts)
    .get("/posts/:id", getOnePost)
    .put("/posts/:id", updatePosts)
    .delete("/posts/:id",daletePosts)

export default potssRouters;