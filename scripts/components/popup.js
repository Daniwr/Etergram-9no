class popup {
    constructor(selector, handleDelete) {
        this._selector = selector;
        this._element = document.querySelector(selector);
        this._btnClose = this._element.querySelector(".popup-close");
        this._form = this._element.querySelector(".form");
        this._inputs = this._form
            ? this._form.querySelectorAll(".form__input")
            : [];
        this._handleDelete = handleDelete;
        this._confirmButton = this._element.querySelector(".popup-delete__confirm");
        this._errorMessage = this._element.querySelector(".popup-delete__error");
        this._pendingDelete = null;
        this._initialValues = null;

        this._inputs.forEach((input) => {
            input.addEventListener("input", () => this._updateFormValidity());
        });
        this._updateFormValidity();

        if (this._confirmButton && typeof this._handleDelete !== "function") {
            throw new Error("A delete handler is required for the confirmation popup.");
        }
    }

    open(cardId, cardElement) {
        if (this._confirmButton) {
            this._pendingDelete = { cardId, cardElement };
            this._errorMessage.textContent = "";
            this._confirmButton.disabled = false;
        }

        this._updateFormValidity();
        this._element.classList.add("popup-open");
        document.body.classList.add("popup-active");
    }

    close() {
        this._pendingDelete = null;
        this._element.classList.remove("popup-open");
        document.body.classList.remove("popup-active");
    }

    _updateFormValidity() {
        if (!this._form) {
            return;
        }

        const hasUnchangedValues = this._initialValues
            && this._inputs.length > 0
            && Array.from(this._inputs).every((input) => (
                input.value.trim() === this._initialValues[input.name]
            ));

        this._inputs.forEach((input, index) => {
            const isBlankRequiredField = input.required && input.value.trim() === "";
            const message = isBlankRequiredField
                ? "Please fill out this field."
                : hasUnchangedValues && index === 0
                    ? "Modify at least one field or close it."
                    : "";
            input.setCustomValidity(message);
        });
    }

    validateForm() {
        if (!this._form) {
            return true;
        }

        this._updateFormValidity();

        if (!this._form.checkValidity()) {
            this._form.reportValidity();
            return false;
        }

        return true;
    }

    setEventListeners() {
        this._btnClose.addEventListener("click", () => {
            this.close();
        });

        if (this._confirmButton) {
            this._confirmButton.addEventListener("click", async () => {
                if (!this._pendingDelete) {
                    return;
                }

                const { cardId, cardElement } = this._pendingDelete;
                this._confirmButton.disabled = true;
                this._btnClose.disabled = true;

                try {
                    await this._handleDelete(cardId, cardElement);
                    this.close();
                } catch (error) {
                    console.error("Card deletion failed:", error);
                    this._errorMessage.textContent = "No se pudo eliminar la tarjeta. Inténtalo de nuevo.";
                } finally {
                    this._confirmButton.disabled = false;
                    this._btnClose.disabled = false;
                }
            });
        }
    }

}

export default popup;