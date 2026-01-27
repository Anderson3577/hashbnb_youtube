import {Router} from "express";
import { connectdb } from "../../config/db.js";
import User from "./model.js";
import bcrypt from "bcryptjs";

const router = Router();
const bcryptSalt = bcrypt.genSaltSync();

router.get("/", async (req, res) => {
    connectdb();
    try{
    const userDoc = await User.find();
    res.json(userDoc);
    }catch(error){
        res.status(500).json(error);
    }
});

router.post("/", async (req, res) => {
    connectdb();
    
    const {name, email, password} = req.body;
    const encriptedPassword = bcrypt.hashSync(password,bcryptSalt);
    try{
        const newUserDoc = await User.create({
            nome: name,
            email,
            password: encriptedPassword,
        });
        res.json(newUserDoc);
     }catch(error){
        res.status(500).json(error);
     }
});

export default router;