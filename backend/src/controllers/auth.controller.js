import {
  registerUser,
  loginUser,
  getUserProfile,
} from "../services/auth.service.js";


export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      message: "Account registered successfully",
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};
// Login existing user
export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
// Get authenticated user's profile
export const getMe = async (req, res, next) => {
  try {
    const user = await getUserProfile(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Profile retrieved successfully",
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};
