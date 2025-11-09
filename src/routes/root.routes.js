import { Router } from "express";
import {
    index_view,
    about_view,
    service_view,
    product_view,
    contact_view,
} from "../controllers/root.controller.js";
import { dashboard_view } from "../controllers/admin.controller.js";

const router = Router();

// Home Route
router.get('/', index_view);
router.get('/about', about_view);
router.get('/services', service_view);
router.get('/products', product_view);
router.get('/contact', contact_view);
router.get('/admin', dashboard_view)


export default router;