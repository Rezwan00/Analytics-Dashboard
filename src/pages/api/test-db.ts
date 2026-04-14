import type { APIRoute } from "astro";
import { db } from "../../db";
import { users } from "../../db/schema";

export const GET: APIRoute = async () => {
  try {
    const result = await db.select().from(users);

    return new Response(JSON.stringify(result, null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("FULL DB ERROR:", error);
    console.error("CAUSE:", error?.cause);

    return new Response(
      JSON.stringify(
        {
          message: error?.message,
          causeMessage: error?.cause?.message,
          causeCode: error?.cause?.code,
          causeDetail: error?.cause?.detail,
          causeHint: error?.cause?.hint,
          causeStack: error?.cause?.stack,
        },
        null,
        2
      ),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};