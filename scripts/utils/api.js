class api {
    constructor(baseUrl) {
        this._baseUrl = baseUrl;
    }

    /** Por defecto se pone el metodo GET sin declararlo */
    getCards() {
        return fetch(`${this._baseUrl}/cards`).then((res) => {
            if (res.ok) {
                return res.json();
            }
            return Promise.reject(new Error(`Error: ${res.status}`));
        });
    }

    createCard(data) {
        return fetch(`${this._baseUrl}/cards`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
        }).then((res) => {
            if (res.ok) {
                return res.json();
            }
            return Promise.reject(new Error(`Error: ${res.status}`));
        });
    }

    updateCard(id, data) {
        return fetch(`${this._baseUrl}/cards/${encodeURIComponent(id)}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
        }).then((res) => {
            if (res.ok) {
                return res.json();
            }
            return Promise.reject(new Error(`Error: ${res.status}`));
        });
    }

    deleteCard(id) {
        return fetch(`${this._baseUrl}/cards/${encodeURIComponent(id)}`, {
            method: "DELETE",
        }).then((res) => {
            if (res.ok) {
                return;
            }
            return Promise.reject(new Error(`Error: ${res.status}`));
        });
    }

/** 
    createCard(card) {
        return fetch(`${this._baseUrl}/cards`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(card)
        }).then((res) => {
            if (res.ok) {
                return res.json();
            }
            return Promise.reject(new Error(`Error: ${res.status}`));
        });
    }
*/
}

export default api;