
function app() {

    const endpoints = {
        logout: 'http://localhost:3030/users/logout',
        getAll: 'http://localhost:3030/data/catches',
        create: 'http://localhost:3030/data/catches',
        update: 'http://localhost:3030/data/catches/',
        delete: 'http://localhost:3030/data/catches/'
    }

    document.getElementById("logout").addEventListener("click", onLogout);
    document.querySelector("aside button").addEventListener("click", onLoad);
    document.getElementById("addForm").addEventListener("submit", onSubmit);
    
    const spanEl = document.querySelector(".email span");
    const userNav = document.getElementById("user");
    const guestNav = document.getElementById("guest");
    const catalogRef = document.getElementById("catches");
    const addBtn = document.querySelector("#addForm button");
    const userData = JSON.parse(sessionStorage.getItem("userData"));

    updateNav();
    
    async function onLogout(e){
        const userData = JSON.parse(sessionStorage.getItem("userData"));
        const response = await fetch(endpoints.logout, {
            method: "GET",
            headers: {
                "X-Authorization": userData.accessToken
            }
        })

        if(!response.ok){
            return;
        }

        sessionStorage.clear();
        window.location.reload();
    }

    function updateNav() {

        const hasUser = JSON.parse(sessionStorage.getItem("userData"));

        if(hasUser){
            guestNav.style.display = "none";
            userNav.style.display = "inline-block";
            addBtn.disabled = false;
            spanEl.textContent = hasUser.email;
        } else {
            userNav.style.display = "none";
            guestNav.style.display = "inline-block";
            addBtn.disabled = true;
            spanEl.textContent = "guest";
        }
    }

    async function onLoad() {

        const res = await fetch(endpoints.getAll);
        const data = await res.json();
        catalogRef.innerHTML = "";

        showAllCatches(data)

    }

    function showAllCatches(data){
        const userData = JSON.parse(sessionStorage.getItem("userData"));
        const userId = userData ? userData._id : null;
        data.forEach(e => {
            const container = document.createElement("div")
            container.classList.add("catch");
            container.innerHTML = createContent(e, userId);
            const [updateBtn, delBtn] = container.querySelectorAll("button");
            updateBtn.addEventListener("click", onUpdate);
        
            delBtn.addEventListener("click", onDelete);
            catalogRef.appendChild(container);
        });
    }

    function onUpdate(e){
        const id = e.target.dataset.id;
        const inputs = e.target.parentElement.querySelectorAll("input");
        const [anglerRef, weightRef, speciesRef, locationRef, baitRef, captureTimeRef] = Array.from(inputs);

        const data = {
            angler: anglerRef.value,
            weight: weightRef.value,
            species: speciesRef.value,
            location: locationRef.value,
            bait: baitRef.value,
            captureTime: captureTimeRef.value
        }
        updateCatches(data, id)
    }

    async function updateCatches(data, id){
        const userData = JSON.parse(sessionStorage.getItem("userData"));
        const options = {
            method: "PUT",
            headers: {
                "Content-Type": "application/json", 
                "X-Authorization":userData.accessToken
            },
            body: JSON.stringify(data)
        }

        await fetch(endpoints.update + id, options);
        await onLoad();
    }

    async function onDelete(e){
        const userData = JSON.parse(sessionStorage.getItem("userData"));
        const id = e.target.dataset.id;
        const options = {
            method: "DELETE",
            headers: {
                "X-Authorization":userData.accessToken
            }
        } 
        await fetch(endpoints.delete + id, options);
        await onLoad()
    }

    function createContent(data, id){

        const hasOwner = id && data._ownerId === id;

        return `
        <label>Angler</label>
        <input type="text" class="angler" value="${data.angler}">
        <label>Weight</label>
        <input type="text" class="weight" value="${data.weight}">
        <label>Species</label>
        <input type="text" class="species" value="${data.species}">
        <label>Location</label>
        <input type="text" class="location" value="${data.location}">
        <label>Bait</label>
        <input type="text" class="bait" value="${data.bait}">
        <label>Capture Time</label>
        <input type="number" class="captureTime" value=${data.captureTime}>
        <button class="update" ${hasOwner ? "" : "disabled"} data-id="${data._id}">Update</button>
        <button class="delete" ${hasOwner ? "" : "disabled"} data-id="${data._id}">Delete</button>`
    }

    function onSubmit(e){
        e.preventDefault();

        const formData = new FormData(e.target);

        const angler = formData.get("angler");
        const weight = formData.get("weight");
        const species = formData.get("species");
        const location = formData.get("location");
        const bait = formData.get("bait");
        const captureTime = formData.get("captureTime");

        if(!angler || ! weight || !species || !location || !bait || !captureTime){
            return;
        }

        saveCatches({angler, weight, species, location, bait, captureTime})

        e.target.reset()
    }

    async function saveCatches(data){
        const userData = JSON.parse(sessionStorage.getItem("userData"));
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Authorization": userData.accessToken
            },
            body: JSON.stringify(data)
        }
        await fetch(endpoints.create, options);
        await onLoad()
    }
    
}

app();