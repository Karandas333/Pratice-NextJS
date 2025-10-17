// File: app/products/[id]/page.tsx
'use client';
import { useEffect, useState } from "react";

// Product ka type define karein
interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
}

// Client components async nahi hote
const ProductDetailPage = ({ params }: { params: { id: string } }) => {
    // FIX 1: 'id' ko seedhe 'params' se lein. Iske liye state ki zaroorat nahi hai.
    const { id } = params;

    const [loading, setLoading] = useState(true);
    const [product, setProduct] = useState<Product | null>(null);

    useEffect(() => {
        // Agar id मौजूद nahi hai, to fetch na karein
        if (!id) {
            setLoading(false);
            return;
        }

        const fetchProduct = async () => {
            try {
                setLoading(true);
                // FIX 2: Fetch call mein 'id' (jo params se aaya hai) seedhe use karein
                const response = await fetch(`/products/api/${id}`);
                
                if (!response.ok) {
                    throw new Error('Product not found');
                }

                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error("Failed to fetch product:", error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]); // FIX 3: Dependency mein 'id' (jo params se aaya hai) use karein. Yeh bilkul sahi hai.

    if (loading) {
        return <div className="text-center mt-10">Loading...</div>;
    }

    if (!product) {
        return <div className="text-center mt-10">Product not found</div>;
    }

    // Product ki details render karein
    return (
        <div className="max-w-2xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-700 mb-4">{product.description}</p>
            <p className="text-xl font-semibold">Price: ${product.price}</p>
        </div>
    );
};

export default ProductDetailPage;