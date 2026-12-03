
class section {
    constructor({items, renderer}, containerSelector) {
        this._items = items;
        this._renderer = renderer;
        this._container = document.querySelector(containerSelector);
    }

    //ESTO SOLO CUANDO RECIBIMOS UN ARREGLO
    renderItems(items = this._items) {
        this._items = items;
        this._items.forEach((item) => {
            //Renderizar el item
            this._renderer(item);
        });
    }

    addItem(element){
        //ESTO SOLO CUANDO QUEREMOS RENDERIZAR UN SOLO ELEMENTO
        //SIEMPRE SE AGREGA DE UNA EN UNA
        this._container.prepend(element);
    }
}

export default section;
