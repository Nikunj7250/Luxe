import axiosInstance from "../axiosInstance";
import { ENDPOINTS } from "../endpoints";


export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description?:string
}

export const getProducts = (signal?: AbortSignal) => {
  return axiosInstance.get<Product[]>(ENDPOINTS.PRODUCT_LIST, { signal });
};

export const getProductById=(productId?:number,signal?:AbortSignal) => {
  return axiosInstance.get<Product[]>(ENDPOINTS.PRODUCT_LIST+`/${productId}`, { signal });

}
