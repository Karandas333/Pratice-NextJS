import { NextResponse } from 'next/server';
import connectDB from '@/db/db-connection';
import ProductModel from '@/models/productModel';
import type { Product } from '@/app/products/api/route';

function isMongoObjectId(value: string): boolean {
  return /^[a-fA-F0-9]{24}$/.test(value);
}

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  // Try numeric id from external API first
  const numericId = Number(id);
  if (!Number.isNaN(numericId)) {
    try {
      const apiRes = await fetch(`https://dummyjson.com/products/${numericId}`);
      if (apiRes.ok) {
        const apiProduct = await apiRes.json();
        const responseProduct: Product = {
          id: apiProduct.id,
          title: apiProduct.title,
          description: apiProduct.description,
          category: apiProduct.category,
          price: apiProduct.price,
          discountPercentage: apiProduct.discountPercentage,
        };
        return NextResponse.json(responseProduct, { status: 200 });
      }
    } catch (_e) {
      // fall through to DB lookup
    }
  }

  // If id looks like a Mongo ObjectId, try DB
  if (isMongoObjectId(id)) {
    try {
      await connectDB();
      const doc = await ProductModel.findById(id).lean();
      if (doc) {
        const responseProduct: Product = {
          id: Math.floor(Math.random() * 1000000),
          title: doc.title,
          description: doc.description,
          category: doc.category,
          price: doc.price,
          discountPercentage: doc.discountPercentage,
        };
        return NextResponse.json(responseProduct, { status: 200 });
      }
    } catch (_e) {
      // ignore and return 404 below
    }
  }

  return NextResponse.json({ message: 'Product not found' }, { status: 404 });
}


