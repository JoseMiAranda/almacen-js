/**
 * Class that add, modify or delete the HTML elements
 * @eample
 * let view = new View()
 * view.clearForm()
 */
export class View {

    #modify = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20.71 7.04c-.34.34-.67.67-.68 1c-.03.32.31.65.63.96c.48.5.95.95.93 1.44s-.53 1-1.04 1.5l-4.13 4.14L15 14.66l4.25-4.24l-.96-.96l-1.42 1.41l-3.75-3.75l3.84-3.83c.39-.39 1.04-.39 1.41 0l2.34 2.34c.39.37.39 1.02 0 1.41M3 17.25l9.56-9.57l3.75 3.75L6.75 21H3z"/></svg>';
    #cross = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M20 20L4 4m16 0L4 20"/></svg>';
    #increment = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M3 19h18a1.002 1.002 0 0 0 .823-1.569l-9-13c-.373-.539-1.271-.539-1.645 0l-9 13A.999.999 0 0 0 3 19"/></svg>';
    #decrement = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M11.178 19.569a.998.998 0 0 0 1.644 0l9-13A.999.999 0 0 0 21 5H3a1.002 1.002 0 0 0-.822 1.569z"/></svg>';

    /**
     * Creates the view controller 
     * Needs the next elements:
     *  - Table(#store)
     *  - Messages(#messages)
     *  - Total(#total)    
     */
    constructor() {
        this.table = document.getElementById('store');
        this.msg = document.getElementById('messages');
        this.total = document.getElementById('total');
    }

    /**
     * Creates a row with the values of the given product
     * @param {Product} product 
     * @returns 
     */
    renderNewProduct(product) {
        const {id, name, units, price, total} = product;
        const values = [id, name, units, price, total];
        const row = this.table.children[1].insertRow();
        row.id = id;
        row.classList.add('odd:bg-white', 'even:bg-black/80', 'even:text-slate-200');

        values.forEach((v) => {
            const cell = row.insertCell();
            cell.textContent = v;
        });

        const cell = row.insertCell();
        const div = document.createElement('div');
        div.append(
            this.createButton(this.#increment, 'increment'), 
            this.createButton(this.#decrement, 'decrement'), 
            this.createButton(this.#modify, 'modify'), 
            this.createButton(this.#cross, 'delete')
        );
        cell.append(div);
        cell.classList.add('opacity-0', 'hover:opacity-100');
        return row;
    }

    /**
     * Udpates the row with the values of the given products
     * @param {Product} product 
     */
    renderUpdateProduct(product) {
        const {id, name, units, price, total} = product;
        const values = [id, name, units, price, total];
        const tr = document.querySelector(`tr[id="${id}"]`);
        
        const tds = document.querySelectorAll(`tr[id="${id}"] td`);
        
        values.forEach((v, i) => {
            tds[i].textContent = v;
        });
        
        tr.id = id;
    }

    /**
     * Deletes the row of the table with id is equals to the given one
     * @param {string} productId 
     */
    renderDelProduct(productId) {
        const rowId = document.querySelector(`tr[id="${productId}"]`);
        rowId.remove();
    }

    /**
     * Updates the stock of the row with id is equas to the given one
     * @param {string} productId 
     * @param {number} units 
     */
    renderChangeStock(productId, units) {
        const rowId = document.querySelector(`tr[id="${productId}"]`);
        rowId.children[2].textContent = units;
    }
    
    /**
     * Updates the store of the row with the id is equals to the given one
     * @param {string} productId 
     * @param {number} total 
     */
    renderStoreImport(productId, total) {
        const rowId = document.querySelector(`tr[id="${productId}"]`);
        rowId.children[4].textContent = total;
    }

    /**
     * Renders the error message to the error element
     * @param {string} msg 
     */
    renderErrorMessage(msg) {
        document.getElementById('messages').innerText = msg;
    }

    createButton(svg, ...classNames) {
        const button = document.createElement('button');
        button.innerHTML = svg;
        button.classList.add('cursor-pointer', 'pointer-events-auto', ...classNames);
        return button;
    }

    /**
     * Sets inputs with the values of the given product
     * @param {Product} product 
     */
    chargeFormWithProduct(product) {
        const {name, price, units} = product;
        const values = [name, price, units];
        let formInputs = document.querySelectorAll('form input');
        let idLabel = document.querySelector('form label');
        const submitButton = document.querySelector('form button');
        formInputs.forEach((input, i) => {
            input.value = values[i];
        });
        
        idLabel.classList.remove('hidden');
        formInputs[0].classList.remove('hidden');
        submitButton.textContent = 'Actualizar';
    }

    /**
     * Clears the value of all inputs 
     */
    clearForm() {
        let formInputs = document.querySelectorAll('form input');
        const submitButton = document.querySelector('form button');
        formInputs.forEach((input) => {
            input.value = '';
        });
        
        submitButton.textContent = 'Añadir';
    }
}