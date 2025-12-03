const tbody = document.querySelector("tbody")
const dataUrl = "http://gadimovsabir-001-site9.mtempurl.com/api/Students"
fetch(dataUrl).then(response=>response.json()).then(data=>{
    data.forEach(item=>{ tbody.innerHTML +=`
        <tr>
        <td>
               <img src="${item.profilePhoto}" width="50"/>
             </td>
             <td>${item.name}</td>
             <td>${item.surname}</td>
             <td>${item.fatherName}</td>
             <td>${item.age}</td>
             <td>${item.grade}</td>
             <td>${item.bio}</td>
            <td> 
            <button class=" btn btn-danger deleteButton " data-id="${item.id}">Delete</button>
            <a href="update.html?id=${item.id}"  class = "btn btn-warning updateBtn"">Update</a>
            </td>
            

             
           </tr>
       `})
   
    const deleteButton = document.querySelectorAll(".deleteButton")
    deleteButton.forEach(item=>{
      item.addEventListener("click",(e)=>{
        let id = item.getAttribute("data-id")
        fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`,{
          method:"DELETE"
        }).then(res=>{
          if(res.ok){
            window.location.reload()
          }
        })
      })
    })

})

