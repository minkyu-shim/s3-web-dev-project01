import { fetchData } from "./utils/fetchData.js";
import { formFactory } from "./utils/formFactory.js"
import { putData } from "./utils/putData.js"

const localURL = "./mock-data/response.json";
const remoteURL = "https://easy-simple-users-rest-api.onrender.com/api/users";

const alert = document.querySelector('.alert');
const spinner = document.querySelector('.spinner-grow');
const usersContainer = document.getElementById("users-container");

let users = [];
let currentUserId = null;

const loadData = async () => {
    spinner.classList.remove("d-none");
    try {
        console.log("Fetching data...");
        const data = await fetchData(remoteURL);

        if (data && data.data) {
            spinner.classList.add("d-none");
            users = data.data;
            displayUsers(users);
            addEventListeners();
        }
    } catch (error) {
        console.error("Failed to load data:", error.message);
        spinner.classList.add("d-none");
        alert.classList.remove("d-none");
        alert.classList.add("alert-danger");
        alert.innerHTML = `Failed to load data: ${error.message}`;
    }
};

const displayUsers = (localUsers) => {
    if (!localUsers || localUsers.length === 0) {
        alert.classList.remove("d-none");
        alert.classList.add("alert-danger");
        alert.innerHTML = "No users found.";
        return;
    }

    localUsers.forEach((user) => {
        const html = `
        <article class="card pb-3">
            <div class="card-image p-3">
                <img src="${user.avatar_url}" alt="${user.name}" height="254px" class="card-img-top object-fit-contain" />
                <span class="card-title">${user.name}</span>
            </div>

            <div class="card-content">
                <ul class="list-group">
                    <li class="list-group-item"><strong>Name: </strong>${user.name}</li>
                    <li class="list-group-item"><strong>Age: </strong>${user.age}</li>
                    <li class="list-group-item">
                        <strong>Gender: </strong> ${user.gender}
                    </li>
                </ul>
                <button data-user-id="${user.id}" data-bs-target="#exampleModal" data-bs-toggle="modal" class="edit-btn btn btn-secondary m-2">Edit</button>
            </div>
        </article>
        `;
        usersContainer.innerHTML += html;
    });
};

const addEventListeners = () => {
    const editButtons = document.querySelectorAll(".edit-btn");

    editButtons.forEach((button) => {
        button.addEventListener("click", (e) => {
            const userId = parseInt(e.target.getAttribute("data-user-id"));
            currentUserId = userId;
            const foundUser = users.find((user) => user.id === userId);

            console.log("Clicked user:", foundUser);

            document.querySelector(".modal-body").innerHTML = "";
            document.querySelector(".modal-body").appendChild(formFactory());
            getModalForm(foundUser);
            document.getElementById("exampleModalLabel").textContent = `Edit ${foundUser.name}`;

            attachSubmitListener();
        });
    });
};

const getModalForm = (foundUser) => {
    const modalForm = document.querySelector(".modal-body").querySelector("form");

    modalForm.userName.value = foundUser.name;
    modalForm.userEmail.value = foundUser.email;
    modalForm.userAge.value = foundUser.age;
    modalForm.userGender.value = foundUser.gender;
    modalForm.avatarUrl.value = foundUser.avatar_url;

    console.log("Form filled with user data");
};

const updateCard = (user) => {
    const cardsArray = Array.from(document.querySelectorAll(".card"));

    const foundCard = cardsArray.find((card) => {
        return card.querySelector("button").getAttribute("data-user-id") == user.id;
    });

    if (foundCard) {
        foundCard.innerHTML = `
            <div class="card-image p-3">
                <img src="${user.avatar_url}" alt="${user.name}" height="254px" class="card-img-top object-fit-contain" />
                <span class="card-title">${user.name}</span>
            </div>

            <div class="card-content">
                <ul class="list-group">
                    <li class="list-group-item"><strong>Name: </strong>${user.name}</li>
                    <li class="list-group-item"><strong>Age: </strong>${user.age}</li>
                    <li class="list-group-item">
                        <strong>Gender: </strong> ${user.gender}
                    </li>
                </ul>
                <button data-user-id="${user.id}" data-bs-target="#exampleModal" data-bs-toggle="modal" class="edit-btn btn btn-secondary m-2">Edit</button>
            </div>
        `;
        console.log("Card updated:", foundCard);
    }
};

const attachSubmitListener = () => {
    const submitBtn = document.querySelector(".submit-btn");

    const newSubmitBtn = submitBtn.cloneNode(true);
    submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);

    newSubmitBtn.addEventListener("click", async () => {
        console.log("Submit button clicked");

        try {
            // STEP 1: READ FORM DATA FIRST
            const nameInput = document.querySelector("#userName");
            const emailInput = document.querySelector("#userEmail");
            const ageInput = document.querySelector("#userAge");
            const genderInput = document.querySelector("#userGender");
            const avatarInput = document.querySelector("#avatarUrl");

            if (!nameInput || !emailInput || !ageInput || !genderInput || !avatarInput) {
                throw new Error("Form fields not found");
            }

            const dataToSend = {
                name: nameInput.value,
                email: emailInput.value,
                age: ageInput.value,
                gender: genderInput.value,
                avatar_url: avatarInput.value,
                id: currentUserId,
            };

            console.log("Data to send:", dataToSend);

            // STEP 2: NOW show the spinner
            document.querySelector(".modal-body").innerHTML = `
                <div class="d-flex justify-content-center align-items-center" style="height: 312px;">
                    <div class="spinner-border" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                </div>
            `;

            // STEP 3: Send data
            const response = await putData(remoteURL, dataToSend);

            if (response) {
                console.log("Response from backend:", response);

                document.querySelector(".modal-body").innerHTML = `
                    <div class="d-flex justify-content-center align-items-center" style="height: 312px;">
                        <div class="alert alert-success" role="alert">
                            ${response.message}
                        </div>
                    </div>
                `;

                // Update the card with new data
                updateCard(dataToSend);

                // Update users array with new data
                const userIndex = users.findIndex(u => u.id == currentUserId);
                if (userIndex !== -1) {
                    users[userIndex] = { ...users[userIndex], ...dataToSend };
                }

                const myModal = document.getElementById("exampleModal");
                const modal = bootstrap.Modal.getInstance(myModal);
                setTimeout(() => {
                    modal.hide();
                    // Re-attach event listeners to the updated button
                    addEventListeners();
                }, 700);
            }
        } catch (error) {
            console.error("Failed to update data:", error);

            document.querySelector(".modal-body").innerHTML = `
                <div class="d-flex flex-column justify-content-center align-items-center" style="height: 312px;">
                    <div class="alert alert-danger w-100" role="alert">
                        ${error.message}
                    </div>
                    <p class="mark" style="margin-top: 10px; font-size: 12px;">${error.stack}</p>
                </div>
            `;
        }
    });
};

loadData();