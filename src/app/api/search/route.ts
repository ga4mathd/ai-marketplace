import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json([]);
  }

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q } },
        { description: { contains: q } },
      ],
    },
    select: {
      id: true,
      name: true,
      slug: true,
      price: true,
      salePrice: true,
      type: true,
      images: true,
      isPremium: true,
      isNew: true,
      soldCount: true,
      version: true,
    },
    take: 20,
  });

  return NextResponse.json(products);
}
