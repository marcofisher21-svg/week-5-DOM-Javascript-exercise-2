// Select the elements
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profile-id");
const profileBio = document.getElementById("profile-bio"); // Note: You don't currently use this in the JS functions
const toggleStatusBtn = document.getElementById("ToggleStatusBtn");
const profileCard = document.getElementById("profilecard");
const profilePic = document.getElementById("profile-pic"); // Selected for efficiency

// Select buttons properly
const updateNameBtn = document.getElementById("UpdateNameBtn");
const updateRoleBtn = document.getElementById("UpdateRoleBtn");
const changeImageBtn = document.getElementById("changeImageBtn");

// Function to update name
function updateName() {
    // Use the current name from the dataset as default in the prompt
    const newName = prompt("Enter a new name:", profileName.dataset.name);
    if (newName) {
        profileName.textContent = "Hello I am " + newName;
        profileName.dataset.name = newName; // Update the data attribute as well
    }
}

// Function to update role
function updateRole() {
    // Use the current role from the dataset as default in the prompt
    const newRole = prompt("Enter a new role:", profileRole.dataset.id);
    if (newRole) {
        profileRole.textContent = "I am a " + newRole;
        profileRole.dataset.id = newRole; // Update the data attribute as well
    }
}

function toggleActiveStatus() {
    // Use Element.classList.toggle() which handles adding/removing more simply
    profileCard.classList.toggle("activestatus");
    profileCard.classList.toggle("inactivestatus");

    // Check which class is now present to set button text
    if (profileCard.classList.contains("activestatus")) {
        toggleStatusBtn.textContent = "Set Inactive";
    } else {
        toggleStatusBtn.textContent = "Set Active";
    }
}

// Function to update image
function updateImage() {
    const newImg = prompt("Enter new image URL:");
    if (newImg) {
        profilePic.src = newImg; // Use the already selected element
    }
}

// Add event listeners (ensure these match the button IDs exactly)
updateNameBtn.addEventListener("click", updateName);
updateRoleBtn.addEventListener("click", updateRole);
toggleStatusBtn.addEventListener("click", toggleActiveStatus);
changeImageBtn.addEventListener("click", updateImage);
