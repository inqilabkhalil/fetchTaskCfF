const urlParams = new URLSearchParams(window.location.search)
const id = urlParams.get("id")
const nameInput = document.querySelector(".nameInput");
const surnameInput = document.querySelector(".surnameInput");
const fatherInput = document.querySelector(".fatherInput");
const ageInput = document.querySelector(".ageInput");
const gradeInput = document.querySelector(".gradeInput");
const bioInput = document.querySelector(".areaInput");
const existimage = document.querySelector(".pictureInput")
 const valueImage = document.querySelector(".valueImg")
 const updateForm = document.querySelector(".updateForm")
fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`).then(res=>res.json()).then(data=>{
    console.log(data)
    nameInput.value = data.name;
    surnameInput.value = data.surname;
    fatherInput.value = data.fatherName;
    ageInput.value = data.age;
    gradeInput.value = data.grade;
    bioInput.value = data.bio;
    existimage.value = data.profilePhoto
    valueImage.src = data.profilePhoto
    updateForm.addEventListener("submit",(e)=>{
        e.preventDefault()
        const name = nameInput.value;
    const surname = surnameInput.value;
    const fatherName = fatherInput.value;
    const age = +ageInput.value;
    const grade = +gradeInput.value;
    const bio = bioInput.value;
    const profilePhoto = existimage.value;
    if(name === ""){
        alert("Ad boş ola bilməz!");
        return;
    }
    if(surname === ""){
        alert("Soyad boş ola bilməz!");
        return;
    }
    if(fatherName === ""){
        alert("Ata adı boş ola bilməz!");
        return;
    }
    if(isNaN(age) || age <= 0){
        alert("Yaş mənfi və ya boş ola bilməz!");
        return;
    }
    if(isNaN(grade) || grade <= 0 || grade > 100){
        alert("Qiymət düzgün deyil (1-100 arası olmalıdır)!");
        return;
    }
        fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`,{
            method:"PUT",
            body:JSON.stringify({
                name,surname,fatherName,age,grade,bio,profilePhoto
            }),
            headers: {"Content-Type": "application/json"},
        }).then(res=>{
            if(res.ok){
                window.location.href = "./index.html"
            }
        })
          

    })

    
})
