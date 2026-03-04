import express  from "express";
import { getPost, getPosts, updatePost, createPost, deletePost } from "../controllers/post";
import { getUsers, getUser, updateUser, createUser, deleteUser } from "../controllers/user";
import { getComments, countComment } from "../controllers/comment";

export const router = express.Router();

router.get('/posts', getPosts)
router.get('/post/:id/comments', getComments)
router.get('/posts/comments-summary', countComment)