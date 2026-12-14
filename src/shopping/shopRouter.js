const shop = express.Router()
const shopController = require("./shopController.js")
const tokenVerification = require('../midleware/tokenVerification.js')
const validateSchema = require('../middlewares/validateSchema.js')
const { objectIdParamsSchema } = require('../schemas/commonSchemas.js')

shop.get('/', tokenVerification, shopController.getShoppings)
shop.get('/searchById/:shoppingId', tokenVerification, validateSchema({params: objectIdParamsSchema('shoppingId')}), shopController.getShoppingById)
shop.post('/create', tokenVerification, shopController.createNewShopping)

module.exports = shop