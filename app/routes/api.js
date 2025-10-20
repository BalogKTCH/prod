import Router from 'express'
import ProductController from '../controllers/productController.js'
import CustomerController from '../controllers/customerController.js'

const router = Router()

router.get('/products', ProductController.index)
router.post('/products', ProductController.store)
router.put('/products', ProductController.update)
router.delete('/products', ProductController.destroy)

router.get('/customers', ProductController.index)
router.post('/customers', ProductController.store)
router.put('/customers', ProductController.update)
router.delete('/customers', ProductController.destroy)




export default router