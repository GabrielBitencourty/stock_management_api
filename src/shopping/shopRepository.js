const Shopping = require('../model/Shopping.js')

async function getShoppings() {
    const shoppings = await Shopping.find()
    return shoppings
}

module.exports = {
    getShoppings
}