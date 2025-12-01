import { IncomingMessage, Server, ServerResponse } from "http";
import { productsController } from "../controller/products.controller";

export const productRoute = (req: IncomingMessage, res: ServerResponse) => {
    // console.log(req.url);
    // console.log(req.method);

    if(req.method === "GET" && req.url ==='/'){
        res.writeHead(200, {"content-type" : "text-plain"});
        res.end("Eita root route")
    }else if(req.url?.startsWith('/products')){
        productsController(req,res);
    }else{
         res.writeHead(200, {"content-type" : "text-plain"});
        res.end("Kisu nai vai")

    }
}