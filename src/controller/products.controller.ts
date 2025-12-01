import { IncomingMessage, ServerResponse } from "http";
import { readProduct, writeProduct } from "../services/products.service";
import { IProduct } from "../types/product.interface";
import { parseBody } from "../services/parse.body";
import { writeFile } from "fs";

export const productsController = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  const url = req.url || "";
  const method = req.method;

  const urlParts = url.split("/");
  const id =
    urlParts[1] === "products" && urlParts[2] ? Number(urlParts[2]) : null;

  const products = readProduct();

  if (method === "GET" && id !== null) {
    const product = products.find((p: IProduct) => p.id === id);

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "Single product route",
        data: product || null,
      })
    );
  } else if (method === "GET" && url === "/products") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "All products route",
        data: products,
      })
    );
  } else if (method === "POST" && url === "/products") {
    let body = await parseBody(req);
    console.log(body);

    const newProduct = {
      id: Date.now(),
      ...body,
    };
    products.push(newProduct);
    writeProduct(products);
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "Registered Successfully!!!",
        data: products,
      })
    );
    
  }else if(method ==="PUT" && id!== null){
    let body = await parseBody(req);
    const index = products.findIndex((p: IProduct) =>
      p.id === id);
    console.log(index)

    if(index < 0){
      res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "Product not found",
      })
    );
    }

    products[index] = {id: products[index].id, ...body};
    console.log(products[index])
    console.log(body)

    writeProduct(products);
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "Updated Successfully!!!",
        data: products[index],
      })
    );

  }else if(method === "DELETE" && id !== null){
    const product = readProduct();
    const index = product.findIndex((p: IProduct)=> p.id === id);
    product.splice(index,1);

    writeProduct(product);
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "Deleted Successfully!!!",
        data: product,
      })
    );
  }
};
