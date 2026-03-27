import { Router } from "express";
import { createUsers, getAllUsers, getOneUser } from "../controllers/users.controller.js";

const usersRouters = Router();

usersRouters 
    .post("/users",createUsers)
    .get("/users",getAllUsers)
    .get("/users/:id",getOneUser)

export default usersRouters;