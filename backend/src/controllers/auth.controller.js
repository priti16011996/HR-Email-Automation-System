import jwt from "jsonwebtoken";
import Joi from "joi";

import User from "../models/User.model.js";

import { env } from "../config/env.js";

import { ApiError } from "../utils/ApiError.js";

import { ApiResponse } from "../utils/ApiResponse.js";

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),

  email: Joi.string().email().lowercase().required(),

  password: Joi.string().min(8).max(128).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required(),

  password: Joi.string().required(),
});

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
};

// REGISTER
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new ApiError(409, "Email already registered");
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const token = generateToken(user._id);

    return res.status(201).json(
      new ApiResponse(201, "Registration successful", {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        token,
      }),
    );
  } catch (error) {
    next(error);
  }
};

// LOGIN
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    if (!user.isActive) {
      throw new ApiError(403, "Your account is inactive");
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password");
    }

    user.lastLoginAt = new Date();

    await user.save();

    const token = generateToken(user._id);

    return res.status(200).json(
      new ApiResponse(200, "Login successful", {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        token,
      }),
    );
  } catch (error) {
    next(error);
  }
};

// GET CURRENT USER
export const getMe = async (req, res, next) => {
  try {
    return res.status(200).json(
      new ApiResponse(200, "User fetched successfully", {
        user: req.user,
      }),
    );
  } catch (error) {
    next(error);
  }
};
