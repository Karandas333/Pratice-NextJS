import { NextResponse } from 'next/server';
import { z } from "zod";
import { createProduct, getProducts } from "@/db/operations";

// Product type definition
export type Product = {
    id?: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
};

// Type for creating a new product from clients (no id expected)
export type NewProduct = Omit<Product, 'id'>;

// GET function to fetch all products
export async function GET(_request: Request) {
    try {
        // Step 1: API aur Database se data ek saath fetch karein
    const [apiResponse, dbProductDocs] = await Promise.all([
        fetch('https://dummyjson.com/products'),
        getProducts() // Yeh Mongoose documents return karega
    ]);

    if (!apiResponse.ok) {
        throw new Error('Failed to fetch products from dummyjson');
    }
    
    const apiData = await apiResponse.json();
    
    // Step 2a: API products ko transform karein (id: number -> string)
    const apiProducts: Product[] = apiData.products.map((product: Product) => ({
        ...product,
    }));

    
    // Step 2b: Database products ko transform karein (_id -> id)
    const dbProducts: Product[] = dbProductDocs.length === 0 ? [] : dbProductDocs.map((doc: any) => { 
        return {
            id: doc.id || Math.floor(Math.random() * 1000000),
            title: doc.title,
            description: doc.description,
            category: doc.category,
            price: doc.price,
            discountPercentage: doc.discountPercentage,
        };
    });
    
    // Step 3: Dono transformed arrays ko combine karein
    const allProducts = [...apiProducts, ...dbProducts];

    return new Response(JSON.stringify(allProducts), { status: 200 });

} catch (error) {
    console.log("Error in GET /products:", error);
    return new Response(JSON.stringify({ message: "Internal Server Error" }), { status: 500 });
}
}

// POST function to create a new product (aapka code theek tha, bas thoda saaf kiya hai)
const createProductSchema = z.object({
    id: z.number().optional(),
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    price: z.number().positive("Price must be a positive number"),
    category: z.string().min(1, "Category is required"),
    discountPercentage: z.number().min(0).max(100, "Discount must be between 0 and 100"),
});

export async function POST(request: Request) {
    try {
        const requestData = await request.json();
        const validatedData: NewProduct = createProductSchema.parse(requestData);

        const newProductDoc = await createProduct(validatedData);

        const productObject = newProductDoc.toObject();
        const responseProduct: Product = {
            id: Math.floor(Math.random() * 1000000), 
            title: productObject.title,
            description: productObject.description,
            category: productObject.category,
            price: productObject.price,
            discountPercentage: productObject.discountPercentage,
        };

        return NextResponse.json(responseProduct, { status: 201 });

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ errors: error.message }, { status: 400 });
        }
        console.error("Error in POST /products:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}