import { Router } from "express";
import { ProductsController } from "../controllers/products-controlers";

const producstsRoutes = Router();
const productsController = new ProductsController();

producstsRoutes.get("/", productsController.index);


export { producstsRoutes }