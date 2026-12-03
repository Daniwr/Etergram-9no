import popup from "./popup.js";

class popupWithForm extends popup {
    constructor(selector, handleSubmit) {
        super(selector);
        this._handleSubmit = handleSubmit;
    }

    getInputValues() {
        const inputValues = {};

        this._inputs.forEach((input) => {
            inputValues[input.name] = input.value.trim();
        });

        return inputValues;
    }

    setInputValues(values) {
        this._inputs.forEach((input) => {
            input.value = values[input.name] ?? "";
        });
        this._initialValues = Object.fromEntries(
            Array.from(this._inputs, (input) => [input.name, input.value.trim()]),
        );
        this._updateFormValidity();
    }

    setEventListeners() {
        super.setEventListeners();
        this._form.addEventListener("submit", async (e) => {
            e.preventDefault();
            if (!this.validateForm()) {
                return;
            }

            try {
                await this._handleSubmit(this.getInputValues());
                this._form.reset();
                this.close();
            } catch (error) {
                console.error("Form submission failed:", error);
            }
        });
    }
}

export default popupWithForm;
