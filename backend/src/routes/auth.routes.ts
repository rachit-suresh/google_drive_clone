import { Elysia, t } from "elysia";
import { authService } from "../services/auth.service";

export const authRoutes = new Elysia({ prefix: "/auth" })
  .post(
    "/register",
    async ({ body, set }) => {
      try {
        const user = await authService.register(body);
        set.status = 201;
        return user;
      } catch (error: any) {
        set.status = 400;
        return { error: error.message };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({ minLength: 8 }),
        fullName: t.String({ minLength: 2 }),
        profilePictureUrl: t.Optional(t.String()),
      }),
    }
  )

  .post(
    "/login",
    async ({ body, set }) => {
      try {
        const result = await authService.login(body);
        return result;
      } catch (error: any) {
        set.status = 401;
        return { error: error.message };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String(),
      }),
    }
  )

  .post("/logout", () => {
    return { message: "Successfully logged out" };
  });
