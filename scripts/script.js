import popupWithForm from "./components/popupWithForm.js";
import popup from "./components/popup.js";
import userInfo from "./components/userinfo.js";
import Card from "./components/card.js";
import api from "./utils/api.js";
import section from "./components/section.js";

const API = new api("https://6aec8865fc3b911e6fd5492b.mockapi.io/api/v1");
window.API = API; // Expose API for debugging purposes

/** 
const addInfo = document.querySelector(".new-user-info");
const cardTemplate = document.querySelector("#card__template");
const container = document.querySelector(".card-container");
*/
const infoEdit = document.querySelector(".user-info-edit");
const userProfile = new userInfo(".user-info");
const newInfo = document.querySelector(".new-user-info");

const deleteConfirmation = new popup("#popup-delete", async (cardId, cardElement) => {
    await API.deleteCard(cardId);
    cardElement.remove();
});
deleteConfirmation.setEventListeners();

const cardSection = new section({
    items: [],
    renderer: renderCard,
}, ".card-container");

function renderCard(data) {
    const card = new Card(
        data,
        "#card__template",
        (cardId, cardElement) => deleteConfirmation.open(cardId, cardElement),
        (cardData, cardInstance) => {
            editPopup.setInputValues(cardData);
            cardBeingEdited = cardInstance;
            editPopup.open();
        },
    );
    cardSection.addItem(card.generatedCard(data));
}

let cardBeingEdited = null;


/**
const initialData = [
    {
        title: "Gilberto Mora",
        link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGhdM8gZ3ZgnHgCs6acRXb4fyAHb7ZfznIjmiP7OmiqQ&s=10",
        description: "Mediocampista"
    }
];
*/

const popupUser = new popupWithForm("#popup-user", ({ name, description }) => {
    userProfile.setUserInfo(name, description);
});
popupUser.setEventListeners();

const popupCard = new popupWithForm("#popup-card", async (data) => {
    const createdCard = await API.createCard(data);
    renderCard(createdCard);
});
popupCard.setEventListeners();

const editPopup = new popupWithForm("#popup-edit-card", async (data) => {
    if (!cardBeingEdited) {
        throw new Error("No card is selected for editing.");
    }

    const updatedCard = await API.updateCard(cardBeingEdited.getId(), data);
    cardBeingEdited.updateData(updatedCard);
    cardBeingEdited = null;
});
editPopup.setEventListeners();



infoEdit.addEventListener("click", () => {
    const currentInfo = userProfile.getUserInfo();
    document.querySelector("#edit__name").value = currentInfo.name;
    document.querySelector("#edit__description").value = currentInfo.description;
    popupUser.open();
});

newInfo.addEventListener("click", () => {
    popupCard.open();
})


/** 
addInfo.addEventListener("click", () => {
    popupCard.open();
});
*/

async function loadCards() {
    try{
        const cards = await API.getCards();
        cardSection.renderItems(cards);

        /*
        cards.forEach((data) => {
            const card = new Card(data, "#card__template");
            card.render();
        });
        */
    } catch (error) {
        console.error("Error loading cards:", error);
    } finally {
        console.log("Finished loading cards from API.");
    }
}

loadCards();

//VALIDAR DATOS DE LAS FORMAS PARA ENVIAR LLAMADAS INECESARIAS A LA API.

//COMPLETAR CRUD DE API, ALTAS, BAJAS Y CAMBIOS
