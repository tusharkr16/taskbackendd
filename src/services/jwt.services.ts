import jwt, { SignOptions, Secret } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET: Secret = process.env.JWT_SECRET || "defaultsecret";
const JWT_EXPIRES_IN = "1h"; 


export const signJwt = (payload: object, expiresIn: SignOptions["expiresIn"] = JWT_EXPIRES_IN): string => {
  const options: SignOptions = { expiresIn };
  return jwt.sign(payload, JWT_SECRET, options);
};


export const verifyJwt = (token: string): object | string => {
  return jwt.verify(token, JWT_SECRET);
};
