function attachEvents() {

    const BASE_URI = `http://localhost:3030/jsonstore/phonebook/`

    const loadBtnRef = document.getElementById("btnLoad");
    loadBtnRef.addEventListener("click", onLoad);
    const ulElement = document.getElementById("phonebook");

    const createBtnRef = document.getElementById("btnCreate");

    createBtnRef.addEventListener("click", onCreate);

    async function onCreate () {

        const personInputRef = document.getElementById("person");
        const phoneInputRef = document.getElementById("phone");
        const person = personInputRef.value;
        const phone = phoneInputRef.value;
        
        const data = {
            "person": person,
            "phone": phone
        };

        const postData = await fetch(BASE_URI,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        personInputRef.value = ""
        phoneInputRef.value = ""
    }

    async function onLoad(){

        ulElement.innerHTML = "";

        const data = await fetch(BASE_URI)
        const res = await data.json();
        console.log(res);

        const arrData = Object.entries(res);
        console.log(arrData);

        arrData.forEach( v => {
            const liEl = document.createElement("li");
            
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent="Delete";
            liEl.dataset.id = v[1]._id;
            deleteBtn.addEventListener("click", onDelete);
            liEl.textContent = `${v[1].person}: ${v[1].phone}`;
            liEl.appendChild(deleteBtn);
            ulElement.appendChild(liEl);
        })

        async function onDelete(e){
            const target = e.target;

            const parent = target.parentElement;
            console.log(parent);

            const ID = parent.dataset.id;
            console.log(ID);    

            const data = await fetch(BASE_URI+ID,{
                method: "DELETE",
            })

            parent.remove();
        
        }
    }
}

attachEvents();