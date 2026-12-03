class Card {
    constructor(data, selector, onDelete, onEdit) {
        this._element = selector;
        this._data = data;
        this._onDelete = onDelete;
        this._onEdit = onEdit;
    }

    generatedCard(player) {
        const template = document.querySelector(this._element);
        const card = template.content.querySelector(".card").cloneNode(true);

        this._title = card.querySelector(".card__name");
        this._cardImg = card.querySelector(".card__image");
        this._description = card.querySelector(".card__description");
        this._likeButton = card.querySelector(".card__button__like");
        this._dislikeButton = card.querySelector(".card__button__dislike");
        this._likeCount = card.querySelector(".button__like__count");
        this._dislikeCount = card.querySelector(".button__dislike__count");
        this._deleteButton = card.querySelector(".card__button__delete");
        this._editButton = card.querySelector(".card__button__edit");

        this._setCardData(player);

        this._likeButton.addEventListener("click", () => {
            const liked = this._likeButton.classList.contains("liked");

            this._likeButton.classList.toggle("liked", !liked);
            if (!liked) {
                this._dislikeButton.classList.remove("disliked");
            }
            this._likeCount.textContent = liked ? "0" : "1";
            this._dislikeCount.textContent = liked ? this._dislikeCount.textContent : "0";
        });

        this._dislikeButton.addEventListener("click", () => {
            const disliked = this._dislikeButton.classList.contains("disliked");

            this._dislikeButton.classList.toggle("disliked", !disliked);
            if (!disliked) {
                this._likeButton.classList.remove("liked");
            }
            this._dislikeCount.textContent = disliked ? "0" : "1";
            this._likeCount.textContent = disliked ? this._likeCount.textContent : "0";
        });

        this._deleteButton.addEventListener("click", () => {
            this._onDelete(this._data.id, card);
        });

        this._editButton.addEventListener("click", () => {
            this._onEdit(this._data, this);
        });

        return card;
    }

    updateData(data) {
        this._data = { ...this._data, ...data };
        this._setCardData(this._data);
    }

    getId() {
        return this._data.id;
    }

    _setCardData(data) {
        this._title.textContent = data.title;
        this._cardImg.src = data.link;
        this._cardImg.alt = data.description;
        this._description.textContent = data.description;
    }

    /*
    render() {
        const container = document.querySelector(".card-container");
        const card = this.generatedCard(this._data);

        container.prepend(card);
    }
    */
}

export default Card;