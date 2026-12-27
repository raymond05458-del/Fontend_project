import axios from "axios";
import type {GetAllProductDto, ProductDto} from "../data/ProductType.ts";

const baseUrl = "http://localhost:8080"

export async function getAllProduct(){
    const response= await axios.get<GetAllProductDto[]>(
        `${baseUrl}/public/product`
    );
    return response.data;
}

export async function  getProductByPid(pid:string){
    const response = await axios.get<ProductDto>(
        `${baseUrl}/public/product/${pid}`
    );
    return response.data;
}