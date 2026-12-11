const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const request = require('supertest')
const app = require('../src/app.js')

const productTest = {
    productName: 'Product Dev test',
    productId: new mongoose.Types.ObjectId().toString(),
    productDescription: 'Product Dev test',
    productPrice: 1279.00,
    productCost: 879.00,
    productStock: 15,
    productCategory: 'Product Dev test',
    productBrand: 'Dev',
    productImage: 'https://exemplo.com',
    productBatch: 'LOTE-test-dev3',
    productSupplier: 'Dev'
}

const authorization = `Bearer ${jwt.sign(
    { email: 'product.integration@example.com' },
    process.env.JWT_SECRET
)}`

describe('Products integration test', () => {
    it('creates, updates, validates, and deletes a product', async () => {
        const invalidIdResponse = await request(app)
            .get('/products/searchById/not-an-object-id')
            .set('Authorization', authorization)

        expect(invalidIdResponse.status).toBe(400)

        const createResponse = await request(app)
            .post('/products/create')
            .set('Authorization', authorization)
            .send(productTest)

        expect(createResponse.status).toBe(201)
        expect(createResponse.body.Products).toMatchObject(productTest)

        const updatedProduct = {
            ...productTest,
            productName: 'Updated Product Dev test',
            productPrice: 1399.00,
            productStock: 12
        }
        const updateResponse = await request(app)
            .put(`/products/update/${productTest.productId}`)
            .set('Authorization', authorization)
            .send(updatedProduct)

        expect(updateResponse.status).toBe(200)
        expect(updateResponse.body.Products).toMatchObject({
            productId: productTest.productId,
            productName: updatedProduct.productName,
            productPrice: updatedProduct.productPrice,
            productStock: updatedProduct.productStock
        })

        const getResponse = await request(app)
            .get(`/products/searchById/${productTest.productId}`)
            .set('Authorization', authorization)

        expect(getResponse.status).toBe(200)
        expect(getResponse.body.Products).toMatchObject({
            productId: productTest.productId,
            productName: updatedProduct.productName,
            productPrice: updatedProduct.productPrice,
            productStock: updatedProduct.productStock
        })

        const deleteResponse = await request(app)
            .delete(`/products/delete/${productTest.productId}`)
            .set('Authorization', authorization)

        expect(deleteResponse.status).toBe(200)
        expect(deleteResponse.body.product).toMatchObject({
            acknowledged: true,
            deletedCount: 1
        })

        const productsResponse = await request(app)
            .get('/products')
            .set('Authorization', authorization)

        expect(productsResponse.status).toBe(200)
        expect(productsResponse.body.Products).not.toEqual(
            expect.arrayContaining([
                expect.objectContaining({ productId: productTest.productId })
            ])
        )
    })
})
