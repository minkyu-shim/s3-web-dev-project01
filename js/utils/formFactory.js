export const formFactory = (user = null) => {
    const form = document.createElement("form");
    form.classList.add("needs-validation");

    // Name
    const nameLabel = labelFactory("User's Name", "userName");
    const nameInput = inputFactory("text", "userName", "form-control", "nameHelp");
    if (user) nameInput.value = user.name;
    nameLabel.classList.add("form-label", "mt-3");

    // Email
    const emailLabel = labelFactory("Email", "userEmail");
    const emailInput = inputFactory("email", "userEmail", "form-control", "emailHelp");
    if (user) emailInput.value = user.email;
    emailLabel.classList.add("form-label", "mt-3");

    // Age
    const ageLabel = labelFactory("Age", "userAge");
    const ageInput = inputFactory("number", "userAge", "form-control", "ageHelp");
    if (user) ageInput.value = user.age;
    ageLabel.classList.add("form-label", "mt-3");

    // Gender
    const genderLabel = labelFactory("Gender", "userGender");
    const genderInput = inputFactory("text", "userGender", "form-control", "genderHelp");
    if (user) genderInput.value = user.gender;
    genderLabel.classList.add("form-label", "mt-3");

    // Avatar URL
    const avatarLabel = labelFactory("Avatar URL", "avatarUrl");
    const avatarInput = inputFactory("text", "avatarUrl", "form-control", "avatarHelp");
    if (user) avatarInput.value = user.avatar_url;
    avatarLabel.classList.add("form-label", "mt-3");

    // Append all fields
    appendNodeElement(form, nameLabel);
    appendNodeElement(form, nameInput);

    appendNodeElement(form, emailLabel);
    appendNodeElement(form, emailInput);

    appendNodeElement(form, ageLabel);
    appendNodeElement(form, ageInput);

    appendNodeElement(form, genderLabel);
    appendNodeElement(form, genderInput);

    appendNodeElement(form, avatarLabel);
    appendNodeElement(form, avatarInput);

    return form;
};

const labelFactory = (text, htmlFor) => {
    const label = document.createElement("label");
    label.htmlFor = htmlFor;
    label.textContent = text;
    return label;
};

const inputFactory = (type, id, className, ariaDescribedby) => {
    const input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.classList.add(className);
    input.ariaDescribedby = ariaDescribedby;
    return input;
};

const appendNodeElement = (parentNode, childNode) => {
    parentNode.appendChild(childNode);
};
