const jwt = require("jsonwebtoken");
const User = require("../models/User");

//Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "24h" });
};

//Register User
exports.registerUser = async (req, res) => {
  const { name, email, password, profileImageUrl } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    //Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already in use" });
    }

    //Create new user
    const user = await User.create({
      name,
      email,
      password,
      profileImageUrl,
    });

    //Generate JWT token
    const token = generateToken(user._id);

    //Send response
    res.status(201).json({
      id: user._id,
      user,
      token,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error registering user", error: err.message });
  }
};

//Login User
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    //Check if user exists
    const user = await User.findOne({ email });

    //Check password
    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //Generate JWT token
    const token = generateToken(user._id);

    //Send response
    res.status(200).json({
      id: user._id,
      user,
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error login user", error: err.message });
  }
};

//Get User Info
exports.getUserInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error getting user info", error: err.message });
  }
};
