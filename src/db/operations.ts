import { NewProduct } from "@/app/products/api/route"; // Sahi type import karein
import ProductModel from "@/models/productModel"; // Standard naming convention ka istemal karein
import connectDB from "./db-connection";

// getProducts function bilkul theek hai
export const getProducts = async () => {
    await connectDB();
    const products = await ProductModel.find().lean();
    return products;
}

// createProduct function ko theek karein
export const createProduct = async (productData: NewProduct) => {
    await connectDB();
    const newProduct = await ProductModel.create(productData);
    
    return newProduct;
}