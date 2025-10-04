function search(){
    let searchInput = document.getElementById('searchInput').value.toUpperCase()
    let table = document.getElementById('dataTable')
    let tr = table.getElementsByTagName('tr')
    
    for(let i = 0; i<tr.length; i++){
        let td = tr[i].innerText
        if(td){
            let text = td.toUpperCase()
            if(text.indexOf(searchInput)> -1){
                tr[i].style.display = ""
            }
            else{
                tr[i].style.display = "none"
            }
        }
    }
}