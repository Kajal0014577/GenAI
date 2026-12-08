const {Router} = require("express")
const authController = require("../controller/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const authRouter = Router()
/**
 * @route POST/api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register",authController.registerUserController)
/**
 * @route POST/api/auth/register
 * @description login user with email and password
 * @access Public
 */
authRouter.post("/login",authController.loginUserController)
/**
 * @route GET/api/auth/register
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */
authRouter.get("/logout",authController.logoutUserController)
authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)
module.exports = authRouter
