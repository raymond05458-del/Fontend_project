import axios from "axios";
import {getAuthConfig} from "../authService/firebaseAuthService.ts";

const baseUrl = "http://localhost:8080"

export async function getUserCart(){
    const response= await axios.get(
        `${baseUrl}/cart/items`,
        await getAuthConfig()
    );
    return response.data;
}

export async function putCartItem(pid:number, quantity:number){
    const response = await axios.put(
        `${baseUrl}/cart/items/${pid}/${quantity}`,
        undefined,
        await getAuthConfig()
    );
    return response.data;
}

export async function patchCartItemQuantity(pid:number, quantity:number){
    const response = await axios.patch(
        `${baseUrl}/cart/items/${pid}/${quantity}`,
        undefined,
        await getAuthConfig()
    );
    return response.data;
}

export async function deleteCartItem(pid:number){
    await axios.delete(
        `${baseUrl}/cart/items/${pid}`,
        await getAuthConfig()
    );
}