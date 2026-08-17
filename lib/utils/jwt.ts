import jwt, { type SignOptions } from "jsonwebtoken";
import type { UserPayload } from "../../src/auth/schema.ts";

export const generateToken = (
    payload: UserPayload,
    secretKey: string,
    expiresIn: SignOptions["expiresIn"] = '1h'
): string => {

    const options: SignOptions = {
        algorithm: 'HS256', // Default secure symmetric algorithm
        expiresIn,
    };

    // 2. Sign and return the token
    return jwt.sign(payload, secretKey, options);
};

