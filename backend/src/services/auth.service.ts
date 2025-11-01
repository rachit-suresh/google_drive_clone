import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, verifyPassword } from "../utils/hash";
import { signToken } from "../utils/jwt";

class AuthService {
  async register(data: {
    email: string;
    password: string;
    fullName: string;
    profilePictureUrl?: string;
  }) {
    const existing = await db.query.users.findFirst({
      where: eq(users.email, data.email),
    });

    if (existing) {
      throw new Error("Email already registered");
    }

    const passwordHash = await hashPassword(data.password);

    const [user] = await db
      .insert(users)
      .values({
        email: data.email,
        passwordHash,
        fullName: data.fullName,
        profilePictureUrl: data.profilePictureUrl,
      })
      .returning();

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async login(data: { email: string; password: string }) {
    const user = await db.query.users.findFirst({
      where: eq(users.email, data.email),
    });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const valid = await verifyPassword(data.password, user.passwordHash);
    if (!valid) {
      throw new Error("Invalid credentials");
    }

    await db
      .update(users)
      .set({ lastLoginAt: new Date().toISOString() })
      .where(eq(users.id, user.id));

    const token = signToken({ userId: user.id, email: user.email });

    const { passwordHash: _, ...userWithoutPassword } = user;

    return {
      accessToken: token,
      tokenType: "bearer",
      expiresIn: 3600,
      user: userWithoutPassword,
    };
  }
}

export const authService = new AuthService();
