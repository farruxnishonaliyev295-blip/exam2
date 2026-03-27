import { Router } from "express";
import usersRouters from "./users.router.js";
import potssRouters from "./posts.router.js";
import commentsRouter from "./comments.router.js";
import likesRouter from "./likes.router.js";

const apiRoutes = Router();

apiRoutes.use(usersRouters, potssRouters, commentsRouter,likesRouter)

export default apiRoutes;