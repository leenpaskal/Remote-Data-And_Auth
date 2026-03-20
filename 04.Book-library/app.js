const tbodyRef = document.querySelector("tbody");
document.getElementById("loadBooks").addEventListener("click", onLoad);
const form = document.querySelector("form")
const h3 = document.querySelector("h3");
let editId = null;
form.addEventListener("submit", onSubmit);

async function onLoad() {
    
    h3.textContent = "FORM";
    tbodyRef.innerHTML = ""
    const data = await fetch(`http://localhost:3030/jsonstore/collections/books/`);
    const res = await data.json();
    const arrRes = Object.entries(res);
    arrRes.forEach(item => createTr(item[0], item[1].title, item[1].author));

    function createTr (ident ,title, author){
        const trEl = document.createElement("tr");
        trEl.dataset.id = ident;

        const tdTitle = document.createElement("td");
        tdTitle.textContent = title;

        const tdAuthor = document.createElement("td");
        tdAuthor.textContent = author;

        const tdButtons = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit"
        editBtn.addEventListener("click", onEdit);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button"; 
        deleteBtn.textContent = "Delete"
        deleteBtn.addEventListener("click", onDelete);

        tdButtons.appendChild(editBtn)
        tdButtons.appendChild(deleteBtn)
        trEl.appendChild(tdTitle)
        trEl.appendChild(tdAuthor)
        trEl.appendChild(tdButtons)
        tbodyRef.appendChild(trEl)
    }

    async function onDelete(e){
        const id = e.target
        const idParent = id.parentElement.parentElement;
        const datasetId = idParent.dataset.id;
        
        const res = await fetch(`http://localhost:3030/jsonstore/collections/books/${datasetId}`,{
            method: "DELETE"
        })
        if(!res.ok){
            return alert("Delete failed!");
        }
        idParent.remove();
        if(editId === datasetId){
            editId = null;
            form.reset();
            h3.textContent = "FORM";
        }
        await onLoad()
    }

    async function onEdit(e){
        const target = e.target;
        const parent = target.parentElement.parentElement;
        const id = parent.dataset.id;
        editId = id;
        h3.textContent = "Edit FORM"

        const [tdTitle, tdAuthor] = parent.querySelectorAll("td");
        form.querySelector('input[name="title"]').value = tdTitle.textContent;
        form.querySelector('input[name="author"]').value = tdAuthor.textContent;
    }
}

async function onSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    console.log(form)
    const formData = new FormData(form);
    console.log(formData)
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    const { author, title} = data;
    const postData = {
        author: author,
        title: title
    }

    if(editId === null){
        const dataSend = await fetch(`http://localhost:3030/jsonstore/collections/books/`,{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(postData)
        })
    } else {

        const dataSend = await fetch(`http://localhost:3030/jsonstore/collections/books/${editId}`,{
             method: "PUT",
             headers: {"Content-Type": "application/json"},
             body: JSON.stringify(postData)
         })

         editId = null;
    }

    form.reset();
    await onLoad();
}