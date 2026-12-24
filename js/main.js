var photoInput = document.querySelector("#photoInput");
var fullName = document.querySelector("#fullName");
var requiredFullName = document.querySelector(".required-name-text");
var phoneNumber = document.querySelector("#phoneNumber");
var requiredPhoneNumber = document.querySelector(".required-phone-text");
var emailAddress = document.querySelector("#emailAddress");
var requiredEmailAddress = document.querySelector(".required-email-text");
var address = document.querySelector("#address");
var group = document.querySelector("#group");
var notes = document.querySelector("#notes");
var isFavorite = document.querySelector("#isFavorite");
var isEmergency = document.querySelector("#isEmergency");
var saveContactBtn = document.querySelector("#saveContactBtn");
var updateContactBtn = document.querySelector("#updateContactBtn");
var rowData = document.querySelector("#rowData");
var favoritesList = document.querySelector("#favoritesList");
var emergencyList = document.querySelector("#emergencyList");
var searchInput = document.querySelector("#searchInput");

var modalElement = document.querySelector("#addContactModal");
var modal = new bootstrap.Modal(modalElement, {
  keyboard: false,
  backdrop: false,
});

var allContacts = [];
var favoriteContacts = [];
var emergencyContacts = [];

if (window.localStorage.getItem("allContacts")) {
  allContacts = JSON.parse(window.localStorage.getItem("allContacts"));
  addContactsToPage();
}

// Add new contact
function addNewContact() {
  var newContact = {
    photoInput: photoInput.files[0] ? photoInput.files[0].name : "",
    fullName: fullName.value,
    phoneNumber: phoneNumber.value,
    emailAddress: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    isFavorite: isFavorite.checked ? true : false,
    isEmergency: isEmergency.checked ? true : false,
  };
  console.log(newContact);
  allContacts.push(newContact);
}
saveContactBtn.addEventListener("click", function () {
  console.log("clicked");
  console.log(allContacts);

  if (validateAll()) {
    addNewContact();
    clearInputsFiled();

    modal.hide();

    addContactsToPage();
    addContactsToLocalStorage();
    successAlert("add");
  }
});

// Clear inputs
function clearInputsFiled() {
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;
}

// Add contacts to page
function addContactsToPage() {
  var contactCardContent = "";

  for (var i = 0; i < allContacts.length; i++) {
    contactCardContent += `<div class="col-md-6">
                    <div class="contact-card h-100 d-flex flex-column">
                      <div class="flex-grow-1">
                        <div class="contact-header">
                            <div class="position-relative">
                                <div class="contact-avatar bg-danger overflow-hidden">
                                    ${contactImg(allContacts[i].photoInput, allContacts[i].fullName)}
                                </div>
                                ${
                                  allContacts[i].isFavorite
                                    ? `<div class="fav-contact position-absolute d-flex justify-content-center align-items-center rounded-circle fw-bold">
                                    <i class="fas fa-star"></i>
                                </div>`
                                    : ""
                                }
                                ${
                                  allContacts[i].isEmergency
                                    ? `<div class="emergency-contact position-absolute d-flex justify-content-center align-items-center rounded-circle fw-bold">
                                    <i class="fas fa-heartbeat"></i>
                                </div>`
                                    : ""
                                }
                            </div>
                            <div class="contact-info">
                                <h4>${allContacts[i].fullName}</h4>
                                <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${allContacts[i].phoneNumber}</span>
                            </div>
                            </div>
                        </div>
                        <div class="contact-details">
                            
                            <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${allContacts[i].emailAddress}</span>
                            </div>
                            <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${allContacts[i].address}</span>
                            </div>
                        </div>
                        ${
                          allContacts[i].group !== "" ||
                          allContacts[i].isEmergency
                            ? `<div class="contact-tags">
                            ${allContacts[i].group !== "" ? `<span class="tag other">${allContacts[i].group}</span>` : ""}
                            ${
                              allContacts[i].isEmergency
                                ? `<span class="tag emergency">
                                <i class="fas fa-heartbeat"></i> Emergency
                                </span>`
                                : ""
                            }
                        </div>`
                            : ""
                        }
                      </div>
                      <div class="contact-actions mt-3 d-flex justify-content-between pt-3">
                        <div class="d-flex gap-1 gap-sm-3">
                            <a href="tel:+${allContacts[i].phoneNumber}">
                            <button class="contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                            </button>
                            </a>
                            <a href="mailto:${allContacts[i].emailAddress}">
                            <button class="contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                            </button>
                            </a>
                        </div>
                        <div class="d-flex gap-1 gap-sm-3">
                            <button onclick="isFavoriteBtn(${i})" class="contact-action favorite ${allContacts[i].isFavorite ? "active" : ""}" title="Favorite">
                            <i class="${allContacts[i].isFavorite ? "fas" : "far"} fa-star"></i>
                            </button>
                            <button onclick="isEmergencyBtn(${i})" class="contact-action emergency ${allContacts[i].isEmergency ? "active" : ""}" title="Emergency">
                            <i class="${allContacts[i].isEmergency ? "fas fa-heartbeat" : "far fa-heart"}"></i>
                            </button>
                            <button onclick="updateContact(${i})" class="contact-action" title="Edit">
                            <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                            <i class="fas fa-trash"></i>
                            </button>
                        </div>
                      </div>
                    </div>
                  </div>`;
  }

  if (allContacts.length >= 1) {
    rowData.innerHTML = contactCardContent;
  } else {
    rowData.innerHTML = `<div class="col">
                    <div class="no-contacts p-5 d-flex flex-column justify-content-center align-items-center">
                      <div class="no-contacts-icon mb-3 d-flex justify-content-center align-items-center rounded-3">
                        <i class="fas fa-address-book"></i>
                      </div>
                      <p class="mb-1">No contacts found</p>
                      <p class="mb-0 fw-normal">Click "Add Contact" to get started</p>
                    </div>
                  </div>`;
  }
  addFavoriteContactsToPage();
  addEmergencyContactsToPage();

  document.getElementById("totalContacts").innerHTML = allContacts.length;
  document.getElementById("contactsCount").innerHTML = allContacts.length;
}
// Contact avatar
function contactImg(img, fullName) {
  if (img) {
    return `<img src="./images/${img}" alt="${fullName}" />`;
  }

  return getInitials(fullName);
}

function getInitials(fullName) {
  var name = fullName.trim().split(" ");
  if (name.length === 1) {
    return name[0][0].toUpperCase();
  }

  var firstLetter = name[0][0];
  var lastLetter = name[name.length - 1][0];

  return (firstLetter + lastLetter).toUpperCase();
}
function addContactsToLocalStorage() {
  window.localStorage.setItem("allContacts", JSON.stringify(allContacts));
}

// Update contact

var globaleIndex = -2;

function updateContact(contactIndex) {
  modal.show();

  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.replace("d-none", "d-block");

  globaleIndex = contactIndex;

  var contact = allContacts[contactIndex];
  photoInput.value = "";
  fullName.value = contact.fullName;
  phoneNumber.value = contact.phoneNumber;
  emailAddress.value = contact.emailAddress;
  address.value = contact.address;
  group.value = contact.group;
  notes.value = contact.notes;
  isFavorite.checked = contact.isFavorite;
  isEmergency.checked = contact.isEmergency;
}

updateContactBtn.addEventListener("click", function () {
  if (validateAll()) {
    ((allContacts[globaleIndex].photoInput = photoInput.files[0]
      ? photoInput.files[0].name
      : ""),
      (allContacts[globaleIndex].fullName = fullName.value));
    allContacts[globaleIndex].phoneNumber = phoneNumber.value;
    allContacts[globaleIndex].emailAddress = emailAddress.value;
    allContacts[globaleIndex].address = address.value;
    allContacts[globaleIndex].group = group.value;
    allContacts[globaleIndex].notes = notes.value;
    allContacts[globaleIndex].isFavorite = isFavorite.checked;
    allContacts[globaleIndex].isEmergency = isEmergency.checked;

    saveContactBtn.classList.remove("d-none");
    updateContactBtn.classList.add("d-none");

    addContactsToPage();
    addContactsToLocalStorage();
    clearInputsFiled();
    modal.hide();

    successAlert("update");
    globaleIndex = -2;
  }
});

// Add Favorite & Emergency contact

function addFavoriteContactsToPage() {
  var favoritesCount = 0;
  var favoritesListContent = "";

  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].isFavorite) {
      //   console.log(allContacts[i]);
      favoritesCount += 1;

      favoritesListContent += `<div class="col-6 col-lg-12">
                  <a href="tel:+${allContacts[i].phoneNumber}" class="sidebar-contact-card d-flex gap-3 align-items-center rounded-3 p-3">
                    <div class="sidebar-contact-avatar" style="background: #3b82f6">
                      ${contactImg(allContacts[i].photoInput, allContacts[i].fullName)}
                    </div>
                    <div class="sidebar-contact-info">
                      <h5>${allContacts[i].fullName}</h5>
                      <p>${allContacts[i].phoneNumber}</p>
                    </div>
                    <div class="sidebar-call-icon favorites-call rounded-3 d-flex justify-content-center align-items-center">
                      <i class="fas fa-phone"></i>
                    </div>
                  </a>
                </div>`;
    }
  }
  //   favoritesList.innerHTML = favoritesListContent;
  if (favoritesCount >= 1) {
    favoritesList.innerHTML = favoritesListContent;
  } else {
    favoritesList.innerHTML = `<div class="col-12 text-center py-4 text-body">
                  <p class="no-contacts">No Favorites yet</p>
                </div>`;
  }
  document.getElementById("favoritesCount").innerHTML = favoritesCount;
  //   favoritesCount = 0;
}

function addEmergencyContactsToPage() {
  var emergencyListContent = "";

  var emergencyCount = 0;
  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].isEmergency) {
      //   console.log(allContacts[i]);

      emergencyCount += 1;
      emergencyListContent += `<div class="col-6 col-lg-12">
                  <a href="tel:+${allContacts[i].phoneNumber}" class="sidebar-contact-card d-flex gap-3 align-items-center rounded-3 p-3">
                    <div class="sidebar-contact-avatar" style="background: #3b82f6">
                      ${contactImg(allContacts[i].photoInput, allContacts[i].fullName)}
                    </div>
                    <div class="sidebar-contact-info">
                      <h5>${allContacts[i].fullName}</h5>
                      <p>${allContacts[i].phoneNumber}</p>
                    </div>
                    <div class="sidebar-call-icon favorites-call rounded-3 d-flex justify-content-center align-items-center">
                      <i class="fas fa-phone"></i>
                    </div>
                  </a>
                </div>`;
    }
  }

  if (emergencyCount >= 1) {
    emergencyList.innerHTML = emergencyListContent;
  } else {
    emergencyList.innerHTML = `<div class="col-12 text-center py-4">
                  <p class="no-contacts">No emergency contacts</p>
                </div>`;
  }
  document.getElementById("emergencyCount").innerHTML = emergencyCount;
}

function isFavoriteBtn(contactIndex) {
  allContacts[contactIndex].isFavorite = !allContacts[contactIndex].isFavorite;

  addContactsToPage();
  addContactsToLocalStorage();
  addFavoriteContactsToPage();
}
function isEmergencyBtn(contactIndex) {
  allContacts[contactIndex].isEmergency =
    !allContacts[contactIndex].isEmergency;

  addContactsToPage();
  addContactsToLocalStorage();
  addEmergencyContactsToPage();
}

// Delete contact
async function deleteContact(contactIndex) {
  const confirmed = await confirmDelete();
  if (confirmed) {
    allContacts.splice(contactIndex, 1);
    addContactsToPage();
    addContactsToLocalStorage();

    successAlert("delete");
  }
}

// Validation
function validateName() {
  var regex = /^[a-zA-z\s]{3,50}$/;
  return regex.test(fullName.value);
}
function validatePhoneNumber() {
  var regex = /^01[0125][0-9]{8}$/;
  return regex.test(phoneNumber.value);
}
function validateEmail() {
  var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return regex.test(emailAddress.value);
}
fullName.addEventListener("input", function () {
  if (validateName() || fullName.value == "") {
    requiredFullName.classList.add("d-none");
  } else {
    requiredFullName.classList.remove("d-none");
  }
});
phoneNumber.addEventListener("input", function () {
  if (validatePhoneNumber() || phoneNumber.value == "") {
    requiredPhoneNumber.classList.add("d-none");
  } else {
    requiredPhoneNumber.classList.remove("d-none");
  }
});
emailAddress.addEventListener("input", function () {
  if (validateEmail() || emailAddress.value == "") {
    requiredEmailAddress.classList.add("d-none");
  } else {
    requiredEmailAddress.classList.remove("d-none");
  }
});

function validateAll() {
  var isPhoneNumDuplicate = allContacts.find(function (contact, index) {
    return contact.phoneNumber === phoneNumber.value && index !== globaleIndex;
  });
  //   console.log("Mode:", validateMode);
  console.log("Current Index:", globaleIndex);
  console.log("Entered Phone:", phoneNumber.value);
  console.log("Duplicate Contact:", isPhoneNumDuplicate);
  var isValid = true;
  if (!validateName()) {
    isValid = false;
    if (fullName.value == "") {
      validationAlert("Missing Name", "Please enter a name for the contact!");
      console.log("Missing Name");
    } else {
      validationAlert(
        "Invalid Name",
        "Name should contain only letters and spaces (2-50 characters)",
      );
      console.log("Invalid Name");
    }
  } else if (!validatePhoneNumber()) {
    isValid = false;
    if (phoneNumber.value == "") {
      validationAlert("Missing Phone Number", "Please enter a phone number!");
      console.log("Missing Phone");
    } else {
      validationAlert(
        "Invalid Phone Number",
        "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      );
      console.log("Invalid Phone");
    }
  } else if (isPhoneNumDuplicate) {
    isValid = false;
    validationAlert(
      "Duplicate Phone Number",
      `A contact with this phone number already exists: ${isPhoneNumDuplicate.fullName}`,
    );
    console.log("Phone Num Duplicate");
  } else if (!validateEmail()) {
    isValid = false;
    validationAlert("Invalid Email", "Please enter a valid email address");
    console.log("Invalid Email");
  }

  return isValid;
}

// function isPhoneNumDuplicate() {
//   for (var i = 0; i < allContacts.length; i++) {
//     if (phoneNumber.value == allContacts[i].phoneNumber) {
//       return true;
//     }
//   }
//   return false;
// }

// Search
searchInput.addEventListener("input", function () {
  console.log("search");
  var contactCardContent = "";
  var contactsSearchCount = 0;
  for (var i = 0; i < allContacts.length; i++) {
    if (
      allContacts[i].fullName
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      allContacts[i].phoneNumber
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      allContacts[i].emailAddress
        .toLowerCase()
        .includes(searchInput.value.toLowerCase())
    ) {
      contactsSearchCount += 1;
      contactCardContent += `<div class="col-md-6">
                    <div class="contact-card h-100 d-flex flex-column">
                      <div class="flex-grow-1">
                        <div class="contact-header">
                            <div class="position-relative">
                                <div class="contact-avatar bg-danger">
                                    ${contactImg(allContacts[i].photoInput, allContacts[i].fullName)}
                                </div>
                                ${
                                  allContacts[i].isFavorite
                                    ? `<div class="fav-contact position-absolute d-flex justify-content-center align-items-center rounded-circle fw-bold">
                                    <i class="fas fa-star"></i>
                                </div>`
                                    : ""
                                }
                                ${
                                  allContacts[i].isEmergency
                                    ? `<div class="emergency-contact position-absolute d-flex justify-content-center align-items-center rounded-circle fw-bold">
                                    <i class="fas fa-heartbeat"></i>
                                </div>`
                                    : ""
                                }
                            </div>
                            <div class="contact-info">
                                <h4>${allContacts[i].fullName}</h4>
                                <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${allContacts[i].phoneNumber}</span>
                            </div>
                            </div>
                        </div>
                        <div class="contact-details">
                            
                            <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${allContacts[i].emailAddress}</span>
                            </div>
                            <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${allContacts[i].address}</span>
                            </div>
                        </div>
                        ${
                          allContacts[i].group !== "" ||
                          allContacts[i].isEmergency
                            ? `<div class="contact-tags">
                            ${allContacts[i].group !== "" ? `<span class="tag other">${allContacts[i].group}</span>` : ""}
                            ${
                              allContacts[i].isEmergency
                                ? `<span class="tag emergency">
                                <i class="fas fa-heartbeat"></i> Emergency
                                </span>`
                                : ""
                            }
                        </div>`
                            : ""
                        }
                      </div>
                      <div class="contact-actions mt-3 d-flex justify-content-between pt-3">
                        <div class="d-flex gap-3">
                            <a href="tel:+${allContacts[i].phoneNumber}">
                            <button class="contact-action call" title="Call">
                            <i class="fas fa-phone"></i>
                            </button>
                            </a>
                            <a href="mailto:${allContacts[i].emailAddress}">
                            <button class="contact-action email" title="Email">
                            <i class="fas fa-envelope"></i>
                            </button>
                            </a>
                        </div>
                        <div class="d-flex gap-3">
                            <button onclick="isFavoriteBtn(${i})" class="contact-action favorite ${allContacts[i].isFavorite ? "active" : ""}" title="Favorite">
                            <i class="${allContacts[i].isFavorite ? "fas" : "far"} fa-star"></i>
                            </button>
                            <button onclick="isEmergencyBtn(${i})" class="contact-action emergency ${allContacts[i].isEmergency ? "active" : ""}" title="Emergency">
                            <i class="${allContacts[i].isEmergency ? "fas fa-heartbeat" : "far fa-heart"}"></i>
                            </button>
                            <button onclick="updateContact(${i})" class="contact-action" title="Edit">
                            <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                            <i class="fas fa-trash"></i>
                            </button>
                        </div>
                      </div>
                    </div>
                  </div>`;
    }
  }
  if (contactsSearchCount >= 1) {
    rowData.innerHTML = contactCardContent;
  } else {
    rowData.innerHTML = `<div class="col">
                    <div class="no-contacts p-5 d-flex flex-column justify-content-center align-items-center">
                      <div class="no-contacts-icon d-flex justify-content-center align-items-center rounded-3">
                        <i class="fas fa-address-book"></i>
                      </div>
                      <p class="mb-0">No contacts found</p>
                      <p class="mb-0">Click "Add Contact" to get started</p>
                    </div>
                  </div>`;
  }
});
// Alert

const confirmDelete = async () => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  return result.isConfirmed;
};

const successAlert = (action) => {
  const messages = {
    delete: {
      title: "Deleted!",
      text: "Item has been deleted successfully.",
    },
    update: {
      title: "Updated!",
      text: "Item has been updated successfully.",
    },
    add: {
      title: "Added!",
      text: "Item has been added successfully.",
    },
  };

  Swal.fire({
    title: messages[action].title,
    text: messages[action].text,
    icon: "success",
    showConfirmButton: false,
    timer: 1000,
  });
};

function validationAlert(titleText, message) {
  Swal.fire({
    icon: "error",
    title: titleText,
    text: message,
    confirmButtonText: "OK",
    allowOutsideClick: false,
    allowEscapeKey: false,
  });
}
"".toLowerCase().includes;

// Reset modal when it closes
modalElement.addEventListener("hidden.bs.modal", function () {
  clearInputsFiled();

  // Reset buttons
  saveContactBtn.classList.remove("d-none");

  updateContactBtn.classList.remove("d-block");
  updateContactBtn.classList.add("d-none");
});
