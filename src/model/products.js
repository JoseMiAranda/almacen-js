/**
 * Class representing a product in the inventory.
 * @eample
 * let tablet = new Product('1', 'Tablet', 4.2, 3)
 * console.log(tablet.productImport()) -> 12.6
 */
export class Product {

    /**
     * Creates an product
     * @constructor
     * @param {string} id  
     * @param {string} name
     * @param {number} price 
     * @param {number} units 
     */
    constructor(id, name, price, units = 0) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.units = units;
    }

    /**
     * Increases or decreases the current units
     * @param {number | string} units - The new current units
     */
    changeUnits(units) {
        this.units += parseInt(units);
    }

    /**
     * Calculates the total import of a product
     * @returns {number} - The total price with two decimal digits 
     */
    productImport() {
        return (this.units * this.price).toFixed(2);
    }

    /**
     * Returns a string representation of the product
     * @returns {string} - A detailed resume of the product
     */
    toString() {
        return `Nombre: ${this.name} - Unidades: (${this.units}) - Total ${this.price} €/u => ${this.productImport()}€`;
    }
}