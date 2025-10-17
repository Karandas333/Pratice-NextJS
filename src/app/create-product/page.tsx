'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
// ⛔️ REMOVED: import { baseUrl } from "../products/api/route";

// Zod schema remains the same
const productSchema = z.object({
    id: z.number().optional(),
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    price: z.preprocess(
        (val) => Number(val),
        z.number().min(100, "Price must be at least 100")
    ),
    category: z.string().min(1, "Category is required"),
    discountPercentage: z.preprocess(
        (val) => Number(val),
        z.number().min(0, "Discount must be at least 0").max(100, "Discount must be between 0 and 100")
    ),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function CreateProductPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
    });

    const onSubmit = async (data: ProductFormData) => {
        setIsLoading(true);
        setMessage(null);

        try {
            // ✅ FIXED: Use a relative URL for the API endpoint
            const response = await fetch(`/products/api`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to create product. Please try again.');
            }

            setMessage({ type: 'success', text: 'Product created successfully!' });
            reset();

        } catch (error) {
            setMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    // The rest of your JSX remains exactly the same...
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
            <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
                <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
                    Create New Product
                </h1>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* All your input fields */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Title
                        </label>
                        <input id="title" type="text" {...register("title")} className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Description
                        </label>
                        <textarea id="description" {...register("description")} rows={3} className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        {errors.description && <p className="mt-2 text-sm text-red-600">{errors.description.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Price
                        </label>
                        <input id="price" type="number" step="0.01" {...register("price")} className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        {errors.price && <p className="mt-2 text-sm text-red-600">{errors.price.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Category
                        </label>
                        <input id="category" type="text" {...register("category")} className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        {errors.category && <p className="mt-2 text-sm text-red-600">{errors.category.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="discountPercentage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Discount Percentage
                        </label>
                        <input id="discountPercentage" type="number" step="0.01" {...register("discountPercentage")} className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        {errors.discountPercentage && <p className="mt-2 text-sm text-red-600">{errors.discountPercentage.message}</p>}
                    </div>
                    
                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-indigo-500 dark:hover:bg-indigo-600"
                        >
                            {isLoading ? 'Creating...' : 'Create Product'}
                        </button>
                    </div>

                    {message && (
                        <div className={`p-4 text-sm rounded-md ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message.text}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}