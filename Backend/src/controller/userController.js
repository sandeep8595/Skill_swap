const userModel = require('../models/auth.model')


async function getMyProfile (req,res){

    try{
        const user = await userModel.findById(req.userId).select("-password")
        if(!user){
            return res.status(404).json({
                message:"User not Found"
            })
        }

        return res.status(200).json({
            message:"Profile fetch Successfully",
            userData:user
        })

    }catch(err){
        console.error("Get Profile Error" , err)
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }

}

async function updateMyProfile (req,res){
    try{
        const {name, avatar, location, bio, skillsOffered, skillsWanted} = req.body;

        const updateData = {};

        if(name !== undefined) updateData.name = name;
        if(avatar !== undefined) updateData.avatar = avatar;
        if(location !== undefined) updateData.location = location;
        if(bio !== undefined) updateData.bio = bio;
        if(skillsOffered !== undefined) updateData.skillsOffered = skillsOffered;
        if(skillsWanted !== undefined) updateData.skillsWanted = skillsWanted;
        
        const updateUser = await userModel.findByIdAndUpdate(
            req.userId,
            updateData,
            {returnDocument:"after",runValidators:true}
        )
        .select("-password");

        if(!updateUser){
            return res.status(404).json({
                message:"User not Found"
            })
        }

        return res.status(200).json({
            message:"Profile update successfully",
            userData:updateUser
        })


    }catch(err){
        console.error("Update Profile Error")
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}

async function getAllUsers(req, res) {
    try {
        const { skill, search } = req.query;

        const filter = {
            _id: { $ne: req.userId }
        };

        if (skill && skill.trim() !== "") {
            filter.skillsOffered = {
                $regex: skill.trim(),
                $options: "i"
            };
        }

        if (search && search.trim() !== "") {
            const searchRegex = {
                $regex: search.trim(),
                $options: "i"
            };
            filter.$or = [
                { name: searchRegex },
                { username: searchRegex }
            ];
        }

        const users = await userModel
            .find(filter)
            .select("-password -email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            count: users.length,
            users
        });

    } catch (err) {
        console.error("Get All Users Error:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}




module.exports = {getMyProfile,updateMyProfile,getAllUsers}
