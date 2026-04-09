import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const ids = searchParams.get("ids");

  if (ids) {
    const products = await prisma.product.findMany({
      where: { id: { in: ids.split(",") } },
      select: { id: true, name: true, slug: true, price: true, salePrice: true },
    });
    return NextResponse.json(products);
  }

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}
