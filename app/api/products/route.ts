import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error("GET_PRODUCTS_ERROR ", error);

    return Response.json(
      { success: false, message: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
