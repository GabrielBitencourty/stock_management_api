const shop = express.Router()
const shopController = require("./shopController.js")
const tokenVerification = require('../midleware/tokenVerification.js')
const validateSchema = require('../middlewares/validateSchema.js')
const { objectIdParamsSchema } = require('../schemas/commonSchemas.js')

shop.get('/', tokenVerification, shopController.getShoppings)

module.exports = shop