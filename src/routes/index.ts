import { producstsRoutes } from "./products-routes";
import { Router } from "express";

const router = Router();

router.use("/products", producstsRoutes);


export { router }