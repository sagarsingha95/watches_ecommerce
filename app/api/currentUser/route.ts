import { verifySession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await verifySession();

    if (!result) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }
    return NextResponse.json({
      user: result.user,
    });
  } catch (error) {
    console.error("Get current user error ", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
