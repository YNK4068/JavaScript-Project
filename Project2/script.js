let name1 = document.getElementById("name"); 
let email = document.getElementById("email");
let customerType = document.getElementById("csType");
let amount = document.getElementById("amount");
let amt = document.getElementById("amt");
let existing_tableData = document.getElementById("existing-tableData");
let new_tableData = document.getElementById("new-tableData");
let remove_btn = document.getElementById("remove-btn")
let existing_tableDataId = 0
let new_tableDataId = 0

// Function for enable amount input field
function changCT(){
    if(customerType.value === "existing"){
        amt.style.display = "inline"
    }
    else{
        amt.style.display = "none"

    }
}

// Function for add cusromer in existing table
function addExistingCtm(){
    let tr = document.createElement('tr') 
    tr.id = `exist-rowdata${existing_tableDataId++}`

    if(amount.value === "" || isNaN(amount.value)){
        alert("please valid Amount")
        return
    }

    const card = ` <td>${name1.value}</td>
                    <td>${email.value}</td>
                    <td>${amount.value}</td>
                    <td><button id = "remove-btn" class = "remove" onclick="removeRow(this)">Remove</button></td>`

    tr.innerHTML = card
    existing_tableData.append(tr); //append <tr> in existing customer table
    
    
}

function addNewCtm(){
    let tr = document.createElement('tr')
    tr.id = `new-rowdata${new_tableDataId++}`

    const card = ` <td>${name1.value}</td>
                    <td>${email.value}</td>
                    <td><button class = "approve" onclick="approve(this)">Approve</button></td>`

    tr.innerHTML = card
    new_tableData.append(tr);  //append <tr> in New customer table
}

// function for remove row from existng table
function removeRow(buttonElement) {
    const tableRow = buttonElement.closest('tr');
    let rowId = tableRow.id;
    let card = document.getElementById(rowId);
    card.remove()
}

// function for move row from new table to existing table
function approve(buttonElement) {
    const tableRow = buttonElement.closest('tr');  
    let rowId = tableRow.id;
    let newRowData = document.getElementById(rowId);
    let cells = newRowData.getElementsByTagName('td')

    const newName = cells[0].textContent;
    const newEmail = cells[1].textContent;

    let tr = document.createElement('tr')
    tr.id = `exist-rowdata${existing_tableDataId++}`

    const card = ` <td>${newName}</td>
                    <td>${newEmail}</td>
                    <td>Approve</td>
                    <td><button id = "remove-btn" class = "remove" onclick="removeRow(this)">Remove</button></td>`
    tr.innerHTML = card
    existing_tableData.append(tr);
    newRowData.remove()
    
}


function submitForm(){
    
    //Chacking that user select Customer type or not
    if(customerType.value === ""){ 
        alert("please select customer type")
        return
    }

    //Checking that user input name and email or not
    if(name1.value === ""){
        alert("Please enter name");
        return
    }
    else if(email.value === ""){
        alert("Please enter email");
        return
    }

    if(customerType.value === "existing"){
        addExistingCtm()
    }
    else if(customerType.value === "new"){
        addNewCtm()
    }
    
}

