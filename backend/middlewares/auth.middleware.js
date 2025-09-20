import jwt from "jsonwebtoken";
import { response } from "../utils/response.js";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    // ✅ Step 2: Verify token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res
          .status(403)
          .json(response(false, "Invalid or expired token"));
      }

      // ✅ Step 3: Attach user info to request
      req.user = decoded; // { id, email }
      next();
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(response(false, "Internal Server Error"));
  }
};
