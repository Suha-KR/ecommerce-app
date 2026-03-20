import { FileHandle } from "./file-handle.model";

export interface Product{
    productId:number
    productName:string,
    productDescription:string,
    productDiscountedPrice:number|string,
    productActualPrice:number|string,
    productImages:FileHandle[]


    displayDiscountedPrice?: string;
  displayActualPrice?: string;

}