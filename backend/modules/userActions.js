import db from "../db/connectDB.js";

// NOTE 
// This is untested because I have local server issues 
// - Amanda
class UserActions {

	constructor() {
		this.users = db.collection('users');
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
