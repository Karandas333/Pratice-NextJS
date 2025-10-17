// Product type definition
import { Product } from '@/app/products/api/route';

// Props for the ProductCard component
type ProductCardProps = {
  product: Product;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { title, description, category, price, discountPercentage } = product;

  // Discounted price calculate karein
  const discountedPrice = price - (price * discountPercentage) / 100;

  return (
    <div className="max-w-sm rounded-lg overflow-hidden shadow-lg bg-white dark:bg-gray-800 m-4 transition-transform transform hover:scale-105">
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2 text-gray-900 dark:text-white">{title}</div>
        <p className="text-gray-700 dark:text-gray-300 text-base">
          {description}
        </p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 dark:bg-gray-700 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 dark:text-gray-200 mr-2 mb-2">
          #{category}
        </span>
      </div>
      <div className="px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold text-green-600 dark:text-green-400">
            ${discountedPrice.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-through">
            ${price.toFixed(2)}
          </p>
        </div>
        <p className="text-sm font-semibold text-red-500">
          ({discountPercentage}% off)
        </p>
      </div>
    </div>
  );
};

export default ProductCard;