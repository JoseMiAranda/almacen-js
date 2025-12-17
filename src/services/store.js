import { Product } from "../model/products.js";

/**
 * Class that retieves, modify and delete the presistant data of the DDBB
 * @eample
 * let store = new Store()
 * controller.findProducts() -> Retreaves all products from ddbb
 */
export class Store {

    #baseUrl = 'http://localhost:3000';

    /**
     * Maps the response to a Product model
     * @param {Response} response 
     * @returns {Product}
     */
    async #parseRespToProduct(response) {
        if(!response.ok) throw 'Error en la BBDD';
        const data = await response.json();
        return new Product(data.id, data.name, data.price, data.units);
    }

    /**
     * Returns an array of all products
     * @returns {Product[]}
     */
    async findProducts() {
        const response = await fetch(`${this.#baseUrl}/products`);
        if(!response.ok) throw 'Error en la BBDD';
        const dataProducts = await response.json();
        const products = [];
        for (const dataProduct of dataProducts) {
            products.push(
                new Product(dataProduct.id, dataProduct.name, dataProduct.price, dataProduct.units)
            );
        }
        return products;
    }

    /**
     * Returns the product with id is the same
     * @param {string} productId 
     * @returns {Product}
     */
    async findProduct(productId) {
        const response = await fetch(`${this.#baseUrl}/products/${productId}`);
        const product = await this.#parseRespToProduct(response);
        return product;   
    }

    /**
     * Creates a product with the given params and save it into the ddbb
     * Units are setted to 0
     * @param {string} name 
     * @param {number} price 
     * @returns 
     */
    async addProduct(name, price) {
        const productLike = { 
            name, 
            price, 
            units: 0,
        };
        const response = await fetch(`${this.#baseUrl}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productLike)
        });
        const product = await this.#parseRespToProduct(response);
        return product;
    }

    /**
     * Updates the product using the given params
     * @param {string} id 
     * @param {string} name 
     * @param {number} price 
     * @returns {Product} The updated product
     */
    async updateProduct(id, name, price) {
        const productLike = {
            id,
            name,
            price,
        }
        const response = await fetch(
            `${this.#baseUrl}/products/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productLike)
        });
        const product = await this.#parseRespToProduct(response);
        return product;
    }

    /**
     * Deletes the product from the ddbb
     * @param {string} id 
     * @returns {true}, throws an execption if is not ok
     */
    async delProduct(id) {
        const response = await fetch(
            `${this.#baseUrl}/products/${id}`, {
            method: 'DELETE',
        });
        if(!response.ok) throw 'Error en la BBDD';
        return true;
    }

    /**
     * Sets units to the product
     * @param {string} id 
     * @param {number} units 
     * @returns {Product} The updated product
     */
    async changeProductUnits(id, units) {
        units = parseInt(units);
        const foundProduct = await this.findProduct(id);
        if((foundProduct.units + units) < 0) throw `El resultado total de existencias no puede ser negativo`;
        
        const response = await fetch(
            `${this.#baseUrl}/products/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({units})
        });
        const product = await this.#parseRespToProduct(response);
        return product;
    }
}