const shopRespository = require('./shopRepository.js')

async function getShoppings() {
    try {
        const shoppings = await shopRespository.getShoppings()
        
        if (!shoppings) {
            return res.status(404).json({
                requestTime: dateTime.getCurrentDateTime(),
                status: 'Error: Somethig went wrong!',
                version: '1.0.0',
            });
        }

        return {
            message: "Shopping fetch successful!",
            requestTime: dateTime.getCurrentDateTime(),
            statusCode: 200,
            version: "0.0.1",
            user: [shoppings],
            count: shoppings.lenght()
        };

    } catch (err) {
        console.log("Error: ", err.message)
        throw err
    }
}

module.exports = {
    getShoppings
}