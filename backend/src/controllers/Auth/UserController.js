// this is the controller for user related operations like registration, login, etc.
import User from "../../modules/Auth/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { AccessToken, RefreshToken } from "../../utils/cookies.js";
import { CreateJsonWebToken } from "../../utils/Jsonwebtoken.js";

// login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body; // if we can change from email and password to username and password and to do that just replace the email to username
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = CreateJsonWebToken(
      { sub: user._id.toString(), authType: "local" },
      process.env.jwt,
      "15m"
    );
    AccessToken(res, token);

    // creating refresh token for user verification
    const refreshToken = CreateJsonWebToken(
      { sub: user._id.toString(), authType: "local" },
      process.env.jwt,
      "1d"
    );
    RefreshToken(res, refreshToken);

    const userObj = user.toObject();
    delete userObj.password;
    res.status(200).json({ message: "Login successful", user: userObj,token,refreshToken });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Server error" });
  }
};

// register user

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userchecker = await User.findOne({ email });
    if (userchecker) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = await User.create({ name, email, password });

    const userObj = user.toObject();
    delete userObj.password;

    res.status(201).json({ message: "User registered successfully", user: userObj });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Server error" });
  }
};

// renew access token using refresh token
const renew = async (req, res, next) => {
  try {
    const oldrefreshToken = req.cookies.RefreshToken;
    if (!oldrefreshToken) {
      return res.status(401).json({ message: "No refresh token provided" });
    }
    const decoded = jwt.verify(oldrefreshToken, process.env.jwt);
    if (!decoded) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }
    const token = CreateJsonWebToken(
      { sub: decoded.sub, authType: decoded.authType },
      process.env.jwt,
      "15m"
    );

    AccessToken(res, token);
    
    res.status(200).json({ message: "Access token renewed successfully" });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Server error" });
  }
};
const forgotPassword = async (req, res, next) => {
  // Implement forgot password logic here
  // but not sure about it yet 
};

export { login, register, renew, forgotPassword };
