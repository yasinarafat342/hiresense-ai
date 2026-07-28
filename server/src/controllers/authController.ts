import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import User from "../models/User";
import { generateToken } from "../utils/generateToken";

// @desc  Register a new user
// @route POST /api/auth/register
export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email and password");
  }

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400);
    throw new Error("User with this email already exists");
  }

  const user = await User.create({ name, email, password, role: role || "seeker" });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id.toString()),
  });
});

// @desc  Login user
// @route POST /api/auth/login
export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id.toString()),
  });
});

// @desc  Google OAuth login (client sends verified Google profile)
// @route POST /api/auth/google
export const googleLogin = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, photoURL } = req.body;

  if (!email) {
    res.status(400);
    throw new Error("Google email is required");
  }

  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({
      name,
      email,
      photoURL,
      authProvider: "google",
      password: Math.random().toString(36).slice(-12), // unusable random password
    });
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id.toString()),
  });
});

// @desc  Get current user profile
// @route GET /api/auth/me
export const getMe = asyncHandler(async (req: any, res: Response) => {
  res.json(req.user);
});

// @desc  Update profile (skills/bio/resumeText power the AI features)
// @route PUT /api/auth/me
export const updateMe = asyncHandler(async (req: any, res: Response) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = req.body.name ?? user.name;
  user.bio = req.body.bio ?? user.bio;
  user.skills = req.body.skills ?? user.skills;
  user.resumeText = req.body.resumeText ?? user.resumeText;

  const updated = await user.save();
  res.json(updated);
});
