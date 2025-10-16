// General Variables

var siteName = document.querySelector("#siteName");
var siteUrl = document.querySelector("#siteUrl");
var addBtn = document.querySelector("#addBtn");
var tableViews = document.querySelector("#tableViews");
var boxModal = document.querySelector("#boxModal");
var escBtn = document.querySelector("#escBtn");

// add event buttons 

escBtn.addEventListener("click", closeBtn);
addBtn.addEventListener("click", addSite);
siteName.addEventListener("input", siteNameValidation)
siteUrl.addEventListener("input", siteUrlValidation)


// function to close the modal

function closeBtn() {
    boxModal.classList.replace("d-block", "d-none")

}
document.addEventListener("keyup", function (event) {
    if (event.key === "Escape") {
    boxModal.classList.replace("d-block", "d-none")
        closeBtn();
    }
})

document.addEventListener("click", function (event) {
    if (event.target.id === "boxModal") {
        closeBtn();
   }
})

// function to add sites
var tableArrayContent = [];
function addSite() {
    if (siteNameValidation() && siteUrlValidation()) {
        boxModal.classList.replace("d-block", "d-none")

        var site = {
            name: siteName.value.trim(),
            url: siteUrl.value.trim(),
        }
        tableArrayContent.push(site);

        displaySites(tableArrayContent);
        clearSites();
        saveToLocalStorage();
    } else {

        boxModal.classList.replace("d-none", "d-block")
        

    }
}

// function to clear inputs
function clearSites() {
    siteName.value = null;
    siteUrl.value = null;
    siteName.classList.remove("is-valid", "is-invalid");
    siteUrl.classList.remove("is-valid", "is-invalid");
}

// function to display
function displaySites() {
    var cartoona = "";
    for (var i = 0; i < tableArrayContent.length; i++) {
        cartoona += `
        <tr>
        <td>${[i + 1]}</td>
        <td>${tableArrayContent[i].name}</td>
        <td><a href="${tableArrayContent[i].url}" target="blank" class="btn btn-primary"><i class="fa-regular fa-eye"></i> Visit</a></td>
        <td><button onclick="deleteSite(${i})" class="btn btn-danger"><i class="fa-solid fa-trash"></i> Delete</button></td>
        </tr>
        `
    }
    tableViews.innerHTML = cartoona;
}

// function to delete
function deleteSite(index) {
    tableArrayContent.splice(index, 1);
    displaySites();
    saveToLocalStorage();
}

// function to save to local storage
if (localStorage.getItem("sites") !== null) {
    tableArrayContent = JSON.parse(localStorage.getItem("sites"));
    displaySites(tableArrayContent);

} else {
    tableArrayContent = [];
}
function saveToLocalStorage() {
    localStorage.setItem("sites", JSON.stringify(tableArrayContent))
}

// function to validate the site name

function siteNameValidation() {
    var regex = /^[A-Za-z0-9\s\-_.']{3,30}$/
    if (regex.test(siteName.value.trim()) === true) {

        siteName.classList.add("is-valid");
        siteName.classList.remove("is-invalid");
        return true;
    } else {

        siteName.classList.add("is-invalid");
        siteName.classList.remove("is-valid");
        return false;
    }
}

// function to validate the site URL

function siteUrlValidation() {
    var regex = /^(https?:\/\/)([\w\-]+(\.[\w\-]+)+)(\/.*)?$/;
    if (regex.test(siteUrl.value.trim()) === true) {


        siteUrl.classList.add("is-valid");
        siteUrl.classList.remove("is-invalid");
        return true;
    } else {

        siteUrl.classList.add("is-invalid");
        siteUrl.classList.remove("is-valid");
        return false;
    }
}

