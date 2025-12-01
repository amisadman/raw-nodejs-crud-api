import path from "path";
import fs from "fs"

const filePath = path.join(process.cwd(), "./src/database/database.json");


export const readProduct = () =>{
    const productsData = fs.readFileSync(filePath,"utf-8");
    // console.log(productsData);
    return JSON.parse(productsData);
}

export const writeProduct = (products: any) =>{
    fs.writeFileSync(filePath,JSON.stringify(products));
}