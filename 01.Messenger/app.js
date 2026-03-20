function attachEvents() {

    const BASE_URI = 'http://localhost:3030/jsonstore/messenger';
    
    const sendBtnRef = document.getElementById("submit");
    sendBtnRef.addEventListener("click", onSend);

    const refreshBtnRef = document.getElementById("refresh");
    refreshBtnRef.addEventListener("click", onRefresh);

    async function onSend(){

        const nameInputRef = document.querySelector('input[name="author"]');
        const authorName = nameInputRef.value;
        const messageInputRef = document.querySelector('input[name="content"]');
        const messageData = messageInputRef.value;

        const author = authorName.trim();
        const content = messageData.trim();
        if (!author || !content) return;

        const sendData = {
            author: author,
            content: content
        }

        const data = await fetch(BASE_URI, {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(sendData)
        })

        nameInputRef.value=""
        messageInputRef.value=""
    }

    async function onRefresh(){

        const textArea = document.getElementById("messages");
        const text = [];

        const data = await fetch(BASE_URI);
        const res = await data.json();
        

        const values = Object.values(res);
        console.log(values);

        values.forEach(v => {
            
            const par = `${v.author}: ${v.content}`;
            text.push(par);
            

        })

        textArea.textContent = text.join("\n");

    }
}

attachEvents();