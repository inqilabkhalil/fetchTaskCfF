const createForm = document.querySelector(".createForm");
const nameInput = document.querySelector(".nameInput");
const surnameInput = document.querySelector(".surnameInput");
const fatherInput = document.querySelector(".fatherInput");
const ageInput = document.querySelector(".ageInput");
const gradeInput = document.querySelector(".gradeInput");
const bioInput = document.querySelector(".areaInput");
const photo = "";
const pictureInput =document.querySelector(".pictureInput")
const dataUrl = "http://gadimovsabir-001-site9.mtempurl.com/api/Students";
createForm.addEventListener("submit", function(e){
    e.preventDefault();

    let name = nameInput.value.trim();
    let surname = surnameInput.value.trim();
    let fatherName = fatherInput.value.trim();
    let age = +ageInput.value.trim();
    let grade = +gradeInput.value.trim()
    let bio = bioInput.value.trim();
    let profilePhoto = pictureInput.value.trim();
    if(name === ""){
        alert("Ad boş ola bilməz!");
        return; 
    }

    if(surname === ""){
        alert("Soyad boş ola bilməz");
        return;
    }

    if(fatherName === ""){
        alert("Ata adı boş ola bilməz");
        return;
    }

    if(isNaN(age) || age <= 0){
        alert("Yaş mənfi və ya boş ola bilməz");
        return;
    }

    if(isNaN(grade) || grade <= 0){
        alert("Qiymət mənfi və ya boş ola bilməz");
        return;
    }

    fetch(dataUrl, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name,
            surname,
            fatherName,
            profilePhoto,
            age,
            grade,
            bio
        })
    })
    .then(res => {
        if(res.ok){
            window.location.href = "./index.html";
        } else {
            alert("Daxil oluna bilmedi");
        }
    })
    .catch(err => console.error(err));
});
