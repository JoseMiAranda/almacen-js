import { Product } from "../model/products.js";
import { Store } from "../services/store.js";
import { View } from "../view/view.js";

/**
 * Class that comunicates bewteen the UI and Model layers
 * @eample
 * let controller = new Controller()
 * controller.getAllProducts()
 */
export class Controller {
  #product;
  #products;

  /**
   * Creates the controller
   * Initializes the UI and Model leyers
   */
  constructor() {
    this.store = new Store(1);
    this.view = new View();
    this.#products = [];
    this.#product = null;
  }

  /**
   * @returns {Product} The current product 
   */
  currentProduct() {
    return this.#product;
  }

  /**
   * Finds all products and render them inside the table
   */
  async getAllProducts() {
    const products = await this.store.findProducts();

    this.#products = products;

    for (const product of this.#products) {
      const productProperties = {
        ...product,
        total: product.productImport(),
      };

      const row = this.view.renderNewProduct(productProperties);
      this.#giveCrudButtons(row, product.id);
    }
  }

  /**
   * Create an product an insert it inside the list
   * @param {string} name - The name of the product
   * @param {number} units - The units of the product between 0 and 100
   * @param {number} price - The price of the product
   */
  async addProductToStore(name, units, price) {
    try {
      this.view.renderErrorMessage("");

      let product = await this.store.addProduct(name, price);
      product = await this.store.changeProductUnits(product.id, units);

      this.#products.push(product);

      const productProperties = {
        ...product,
        total: product.productImport(),
      };

      const row = this.view.renderNewProduct(productProperties);
      this.#giveCrudButtons(row, product.id);
    } catch (e) {
      this.view.renderErrorMessage(e);
    }
  }

  /**
   * Updates the current product with the next values and update the row of the table
   * @param {*} name - The new name of the product
   * @param {*} units - The new units of the product between 0 and 100
   * @param {*} price - The new price of the proudct
   */
  async updateProductInStore(name, units, price) {
    try {
      this.view.renderErrorMessage("");

      const id = this.#product.id;

      let updated = await this.store.updateProduct(id, name, price);
      updated = await this.store.changeProductUnits(id, units);

      const index = this.#products.findIndex((p) => p.id == id);
      this.#products[index] = updated;

      const productProperties = {
        ...updated,
        total: updated.productImport(),
      };

      this.view.renderUpdateProduct(productProperties);

      this.#product = updated;
    } catch (e) {
      this.view.renderErrorMessage(e);
    }
  }

  /**
   * Deleted the product from the list and deletes also the row of the table
   * @param {string} productId 
   */
  async deleteProductFromStore(productId) {
    try {
      this.view.renderErrorMessage("");

      await this.store.delProduct(productId);

      this.#products = this.#products.filter((p) => p.id != productId);

      if (this.#product?.id == productId) this.#product = null;

      this.view.renderDelProduct(productId);
    } catch (e) {
      this.view.renderErrorMessage(e);
    }
  }

  /**
   * Updates the units of an product and updates the row of the list
   * @param {string} productId
   * @param {number} units A number between 0 and 100
   */
  async changeProductStock(productId, units) {
    try {
      this.view.renderErrorMessage("");

      const updated = await this.store.changeProductUnits(productId, units);

      const index = this.#products.findIndex((p) => p.id == productId);
      this.#products[index] = updated;

      this.view.renderChangeStock(productId, updated.units);
      this.view.renderStoreImport(productId, updated.productImport());
    } catch (e) {
      this.view.renderErrorMessage(e);
    }
  }

  /**
   * Set all inputs' values to the default value from the product
   */
  resetForm() {
    this.view.chargeFormWithProduct(this.#product);
  }

  /**
   * Clears the inputs' values
   */
  clearForm() {
    this.#product = null;
    this.view.clearForm();
  }

  /**
   * Returns the product with the correspondant id 
   * @param {*} id 
   * @returns {Product}
   */
  #getProductById(id) {
    return this.#products.find((p) => p.id == id);
  }

  /**
   * Addes funtionalities to action buttons
   * @param {HTMLTableRowElement} row 
   * @param {string} productId 
   */
  #giveCrudButtons(row, productId) {
    row.querySelector(".increment").addEventListener("click", async () => {
      const product = this.#getProductById(productId);
      if (product.units >= 100)
        return this.view.renderErrorMessage("El máximo son 100 unidades");

      await this.changeProductStock(productId, product.units + 1);
    });

    row.querySelector(".decrement").addEventListener("click", async () => {
      const product = this.#getProductById(productId);
      if (product.units <= 0)
        return this.view.renderErrorMessage("El mínimo son 0 unidades");

      await this.changeProductStock(productId, product.units - 1);
    });

    row.querySelector(".modify").addEventListener("click", () => {
      this.#product = this.#getProductById(productId);
      this.view.chargeFormWithProduct(this.#product);
    });

    row.querySelector(".delete").addEventListener("click", async () => {
      await this.deleteProductFromStore(productId);
    });
  }
}
