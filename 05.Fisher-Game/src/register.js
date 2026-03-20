function register(){

    document.querySelector("form").addEventListener("submit", onSubmit);

    async function onSubmit(e) {
        e.preventDefault();
        const BASE_URL = 'http://localhost:3030/users/register';

        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        console.log(data);

        const { email, password, rePass } = data;

        if(!email || !password){
            alert("Invalid username/password")
            form.reset();
            return;
        };

        if(password !== rePass){
            alert("Passwords don't match");
            form.reset();
            return;
        };

        try {
            const res = await fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
            });

            const result = await res.json().catch(() => ({}));
            sessionStorage.setItem("userData", JSON.stringify(result));

            if (!res.ok) {
            throw new Error(result.message || "Registration failed");
            }
            console.log(result);

            form.reset();
            window.location = "index.html";

        } catch (err) {

        alert(err.message);

        }
    }
}

register();