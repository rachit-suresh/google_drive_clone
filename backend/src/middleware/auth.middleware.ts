import { Elysia } from "elysia";
import { verifyToken } from "../utils/jwt";
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export const authMiddleware = new Elysia().derive(async ({ headers, set }) => {
  const authHeader = headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    set.status = 401;
    throw new Error("Unauthorized: No token provided");
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verifyToken(token);

    const user = await db.query.users.findFirst({
      where: eq(users.id, payload.userId),
    });

    if (!user) {
      set.status = 401;
      throw new Error("Unauthorized: User not found");
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  } catch (error) {
    set.status = 401;
    throw new Error("Unauthorized: Invalid token");
  }
});
