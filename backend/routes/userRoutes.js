const express=require("express");
const router=express.Router();
const User=require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");







router.post("/users/register", async (req, res) => {
   

    try {
        let { username, name, age, sex, password } = req.body;

        let newUser = new User({
            username,
            name,
            age,
            sex,
            password
        });

        await newUser.save();

        res.json(newUser);

    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});









router.put("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(updatedUser);

    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});








router.delete("/users/:id", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});



router.get(
    "/users",
    authMiddleware,
    async (req, res) => {

        const users = await User.find();

        res.json(users);
    }
);

router.get("/profile", authMiddleware, async (req, res) => {

    const user = await User.findById(req.user.id)
        .select("-password");

    res.json(user);
});

module.exports=router;