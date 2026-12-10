import { Router } from "express";
import {
  createPost,
  getAll,
  updatePost,
  deletePost,
} from "../controllers/post.controller.js";
const router = Router();

router.route("/create").post(createPost);
router.route("/getAll").get(getAll);
router.route("/update/:id").patch(updatePost);
router.route("/delete/:id").delete(deletePost);

export default router;
