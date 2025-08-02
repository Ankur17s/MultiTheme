import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";

const useGetProducts = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}products`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.log(err);
    }
  };

  return { data };
};

export default useGetProducts;
