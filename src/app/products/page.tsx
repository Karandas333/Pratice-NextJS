'use client';

import ProductCard from "@/components/Product-card";
import { Product } from "./api/route";
import { useState, useEffect } from "react"; // 1. Import useEffect

export default function ProductsPage() { // Renamed for clarity
  // 2. State for loading and for the products data
  const [isLoading, setIsLoading] = useState(true); // Start as true
  const [products, setProducts] = useState<Product[]>([]);

  // 3. Use useEffect to fetch data once when the component mounts
  useEffect(() => {
    // It's a good practice to define an async function inside the effect
    const fetchProducts = async () => {
      try {
        const response = await fetch('/products/api');
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data: Product[] = await response.json();
        setProducts(data); // Store the fetched data in state
      } catch (error) {
        console.error("Error fetching products:", error);
        // You could also set an error state here to show an error message
      } finally {
        setIsLoading(false); // Stop loading, whether it succeeded or failed
      }
    };

    fetchProducts(); // Call the function to start fetching
  }, []); // 4. The empty array [] means this effect runs only ONCE

  // 5. Render loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading products....
      </div>
    );
  }

  // 6. Render the product list once data is loaded
  return (
    <div className="min-h-screen w-full flex flex-wrap justify-center items-start bg-gray-100 dark:bg-gray-900 p-8">
      {products.length > 0 ? (
        products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}