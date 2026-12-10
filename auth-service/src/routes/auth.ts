import express  from "express"
import { AuthController } from "../controllers/AuthController.js"

const router=express.Router()

const authController=new AuthController()

router.post('/register',(req,res) =>authController.register(req,res) )//why this? beacuse it resolve binding(context) issue



export default router