const userModel = require("../models/Usermodels.js")

exports.createUser = async (req, res) => {
    try {
        const userData = req.body;
        if (!userData.name || !userData.age) {
            res.json({ message: 'Required fields are missing' })
            return
        }
        await userModel.collection.insertOne(userData);
        return res.json({ message: 'User Added Successfully' })
    } catch (Err) {
        return res.json({ message: Err })
    }

}

exports.listUser = async (Request, res) => {
    try {
        const users = await userModel.find()
        return res.json(users)
    } catch (Err) {
        return res.json({ message: Err })
    }
}

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userData = req.body;
        if (!userData.name || !userData.age || !id) {
            res.json({ message: 'Required fields are missing' })
            return;
        }
        await userModel.findByIdAndUpdate(id, userData)
        return res.status(200).json({ message: 'User updated successfully' })

    } catch (Err) {
        return res.json({ message: Err })
    }
}


exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;


        await userModel.findByIdAndDelete(id)
        return res.status(200).json({ message: 'User Deleted successfully' })

    } catch (Err) {
        return res.json({ message: Err })
    }
}