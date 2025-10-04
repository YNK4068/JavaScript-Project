let myForm = document.getElementById('employeeForm')
let name1 = document.getElementById('name')
let age = document.getElementById('age')
let email = document.getElementById('email')
let department = document.getElementById('department')
let employeeTableBody = document.getElementById('employeeTableBody')
let searchInput = document.getElementById('searchInput')
let empId = 0;

//Function for edit employee
function editEmp(element){
    let editId = element.closest('tr').id
    let editRow = document.querySelector(`#${editId}`)
    let editData = editRow.getElementsByTagName('td')
    name1.value =editData[0].textContent
    age.value = editData[1].textContent
    email.value = editData[2].textContent
    department.value = editData[3].textContent

    
}

//Function for delete employee
function deleteEmp(element){
    let trId = element.closest('tr').id
    document.getElementById(trId).remove()
}

//Function for search employee
searchInput.addEventListener('keyup',function(e){
    let tr = employeeTableBody.getElementsByTagName('tr')
    let search = searchInput.value.toUpperCase()
   
    for(let i = 0; i<tr.length; i++){
        if(tr){
            let td = tr[0].innerText.toUpperCase()
            if(td.indexOf(search)> -1){
                tr.style.display = ""
            }
            else{
                tr.style.display = "none"
            }
        }
    }
}) 

//Function for add employee
myForm.addEventListener('submit',function(e){
    e.preventDefault();
    
    let tr = document.createElement('tr')
    tr.id = `emp-id${empId++}`
    tr.innerHTML = `<td>${name1.value}</td>
                    <td>${age.value}</td>
                    <td>${email.value}</td>
                    <td>${department.value}</td>
                    <td><button onclick = "editEmp(this)">Edit</button><button onclick = "deleteEmp(this)">Delete</button></td>
                    `
    employeeTableBody.prepend(tr)

    // name1.value=''
    // age.value=''
    // email.value=''
    // department.value=''
    
})
