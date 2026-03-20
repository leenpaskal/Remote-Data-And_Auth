function login(){
    const endpoint = "http://localhost:3030/users/login";
    document.querySelector("form").addEventListener("submit", onSubmit);

    function onSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form)
        
        const email = formData.get("email");
        const password = formData.get("password");

        if(!email || !password){
            alert("ops Error");
            return;
        }
        
        onLogin({email, password});
    };

    async function onLogin(data){
        const options = {
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }

        const res = await fetch(endpoint, options);

        if(res.status !== 200){
            alert("ops server Error");
            return;
        } 

        const userData = await res.json();
        sessionStorage.setItem("userData", JSON.stringify(userData));

        window.location = "index.html";
    }
}

login();