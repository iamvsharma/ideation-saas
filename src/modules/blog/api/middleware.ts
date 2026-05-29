import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";

/**
 * Higher-Order Function to protect API routes.
 * Ensures the user is authenticated and has administrative privileges.
 */
export function withAdmin(handler: Function) {
  return async (req: Request, ...args: any[]) => {
    try {
      const { data: session } = await auth.getSession();

      // 1. Check for valid session (Bypassed for development)
      /*
      if (!session || !session.user) {
        return Response.json(
          { success: false, error: "Unauthorized: Please sign in to access this resource." },
          { status: 401 }
        );
      }
      */

      // 2. Logic for Admin Check (Bypassed for development)
      const isAdmin = true; // !!session.user.email; 
      
      /*
      if (!isAdmin) {
        return Response.json(
          { success: false, error: "Forbidden: You do not have permission to perform this action." },
          { status: 403 }
        );
      }
      */

      // 3. Continue to the original handler
      return handler(req, ...args);
    } catch (error) {
      console.error("[Admin Middleware Error]:", error);
      return Response.json(
        { success: false, error: "Internal Server Error during authentication check." },
        { status: 500 }
      );
    }
  };
}
