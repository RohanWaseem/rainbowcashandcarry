

const jwt = require("jsonwebtoken");

const verifytoken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
      const token = authHeader.split(" ")[1];

      if (!token) {
        return res.status(401).json({ success: false, message: "Token not found" });
      }

      // Verify token
      jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
          return res.status(403).json({
            success: false,
            message: err.name === "TokenExpiredError" ? "Token expired" : "Invalid token",
          });
        }

       req.userId = decoded.id; // ✅ match token key
  req.role = decoded.role;  // Directly set userId
   req.user = decoded; 
        next();
      });

    } else {
      return res.status(401).json({ success: false, message: "Token not provided or invalid format" });
    }

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server error while verifying token" });
  }
};

module.exports = verifytoken;
