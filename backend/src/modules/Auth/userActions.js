import db from "../db/connectDB.js";
import "../Middleware/authe.js";

const Users = db.collection('users');
/*
export const deleteUser = async(req, res) => {

	const user_id = req.userId || req.user?._id || req.user?.id;
	try {
		const user = await Users.findById(user_id);
		if(!user) {
			return res.status(404).json({message: "User not found" });
		}

		await user.deleteOne();
		res.status(200).json({
			message: "Account deleted"
		});
	} catch(e) {
		res.status(500).json({ message: "Server error" });
	}	
};



class UserActions {

	constructor(req, res) {
		this.users = db.collection('users');
		this.userId = req.userId || req.user?._id || req.user?.id;
	}
	
	// Frontend should have a confirmation window before this is called
	// Something like "Are you sure you want to delete your account?"
	async deleteUser(_username, _password){
			
		try {
			const filter = {username: _username,
					password: _password
			};

			const res = await this.users.deleteOne(filter);
			console.log("Deleted users:", res.deletedCount);
		} catch (err) {
			console.error("Error in deleteUser():", err);
		} finally { await db.close(); }
	}

	async updatedUser(req, res){
		
		try {
			const newData = {...req.body};
			console.log(newData);
			const filter = {
			firstName: req.firstName,
			lastName: req.lastName,
			};

			const update = {
			$set: {firstName: req.firstName,
			      lastName: req.lastName,
			      age: req.age},
		};	
			const result = await users.updateOne(filter, update);
			console.log("Updated users: ", result.modifiedCount); 
		} catch(err){
			console.error("Error in updateUser(): ", err);
		} finally { await db.close(); }
	}
}

module.exports = UserActions;
*/
