const Shopping = require('../model/Shopping.js')

async function getShoppings() {
    const shoppings = await Shopping.find()
    return shoppings
}

async function getShoppingById(shopId) {
    const shopping = await Shopping.find({
        _id: shopId
    })

    return shopping
}

module.exports = {
    getShoppings,
    getShoppingById
}