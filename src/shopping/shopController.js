const shopServices = require('./shopServices.js')

async function getShoppings(req, res) {
    const shoppings = await shopServices.getShoppings()
    res.status(200).json(shoppings)
}

module.exports = {
    getShoppings
}