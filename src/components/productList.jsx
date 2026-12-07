
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../features/products/productSlice";

const ProductList = () => {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <h2 className="text-center text-xl font-semibold mt-10">
        Loading Products...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="text-center text-red-500 mt-10">
        Error: {error}
      </h2>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          All Products
        </h1>

        <p className="text-gray-500 mt-2">
          Explore our latest collection
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4"
          >

            {/* Product Image */}
            <div className="h-56 flex items-center justify-center bg-white mb-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain hover:scale-105 transition duration-300"
              />
            </div>

            {/* Product Details */}
            <div>
              <h2 className="text-base font-semibold text-gray-800 line-clamp-2 min-h-12">
                {product.title}
              </h2>

              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between mt-4">

                <p className="text-xl font-bold text-gray-900">
                  ${product.price}
                </p>

                <span className="text-sm text-yellow-600 font-medium">
                  ⭐ {product.rating?.rate}
                </span>

              </div>

              {/* Button */}
              <button className="w-full bg-gray-900 text-white py-2.5 rounded-lg mt-4 hover:bg-blue-600 transition duration-300">
                Add To Cart
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default ProductList;
