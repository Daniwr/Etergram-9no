class userInfo {
    constructor(selector) {
        this._element = document.querySelector(selector);
        this._userInfoName = this._element.querySelector(".user-info__name");
        this._userInfoDescription = this._element.querySelector(".user-info__description");
    }

    setUserInfo(name, description) {
        this._userInfoName.textContent = name;
        this._userInfoDescription.textContent = description;
    }

    getUserInfo() {
        return {
            name: this._userInfoName.textContent,
            description: this._userInfoDescription.textContent
        };
    }
}

export default userInfo;
