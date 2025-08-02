import { useSelector } from "react-redux";
import useGetProducts from "../../hooks/useGetProducts";
import type { Product } from "../../utils/types/productType";
import type { RootState } from "../../redux/store";

const index = () => {
  const { data } = useGetProducts();
  const products = data as Product[];
  const theme = useSelector((state: RootState) => state.theme.currentTheme);

  return (
    <div className="px-4 py-4">
      <h1
        className={`text-2xl font-bold mb-4 text-gray-900 ${
          theme == "Theme 2" && "text-white"
        }`}
      >
        Welcome to the Home Page
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {products.map((product) => (
          <div
            key={product.id}
            className={`border p-4 rounded shadow 
                       transition ${
                         theme === "Theme 2" ? "bg-gray-700 text-white" : ""
                       } `}
          >
            <h2 className="font-semibold text-center text-lg">
              {product.title}
            </h2>

            <div className="flex justify-center py-2">
              <img
                src={product.image}
                className="h-48 w-48 object-contain"
                alt={product.title}
              />
            </div>

            <p className="text-sm">
              {product.description.substring(0, 100)}...
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default index;
