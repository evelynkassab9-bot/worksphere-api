
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const generateTokens = (user) => {
  const accessToken = jwt.sign(
    {
      sub: user.id,
      email: user.email
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m"
    }
  );

  const refreshToken = crypto.randomBytes(64).toString("hex");

  const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  const refreshTokenExpiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  );

  return {
    accessToken,
    refreshToken,
    refreshTokenHash,
    refreshTokenExpiresAt
  };
};

module.exports = generateTokens;
