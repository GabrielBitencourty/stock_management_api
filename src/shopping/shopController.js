const shopServices = require('./shopServices.js')
const dateTime = require('../utils/datetimeUtils.js')

async function getShoppings(req, res) {
    const shoppings = await shopServices.getShoppings()
    res.status(200).json(shoppings)
}

async function getShoppingById(req, res) {
    const shopId = req.params.shoppingId

    if (!shopId) {
        res.status(404).json({
            requestTime: dateTime.getCurrentDateTime(),
            status: 'Error: Shopping ID is required!',
            version: '1.0.0',
        })
    }

    const shopping = await shopServices.getShoppingById(shopId)
    res.status(shopping.statusCode || 404).json(shopping)

}

async function createNewShopping(req, res) {
    const body = req.body

    if (!body) {
        res.status(404).json({
            requestTime: dateTime.getCurrentDateTime(),
            status: 'Error: Missing body!',
            version: '1.0.0',
        })
    }

    const newShopping = await shopServices.createNewShopping(body)
    res.status(newShopping.statusCode || 500).json(newShopping)
}

module.exports = {
    getShoppings,
    getShoppingById,
    createNewShopping
}