const form = document.getElementById('auth-form');
const toggleBtn = document.getElementById('toggle-auth');
const nameField = document.getElementById('name-field');
const formTitle = document.getElementById('form-title');
const mainBtn = document.getElementById('main-btn');
const sessionInfo = document.getElementById('session-info');
const windowFrame = document.querySelector('.window-frame');

let isLogin = true;

toggleBtn.addEventListener('click', () => {
    isLogin = !isLogin;
    windowFrame.classList.add('glitch-effect');
    setTimeout(() => windowFrame.classList.remove('glitch-effect'), 200);

    if (isLogin) {
        formTitle.innerText = "Access_Granted?";
        mainBtn.innerText = "Execute_Login";
        toggleBtn.innerText = "New_Identity_Required? [Create_Account]";
        sessionInfo.innerText = "Standard_Login";
        nameField.classList.add('hidden');
    } else {
        formTitle.innerText = "Initialize_New_User";
        mainBtn.innerText = "Confirm_Identity";
        toggleBtn.innerText = "Already_Stored? [Back_to_Login]";
        sessionInfo.innerText = "Identity_Creation";
        nameField.classList.remove('hidden');
    }
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/login' : '/register';
    
    const data = {
        email: document.getElementById('auth-email').value,
        senha: document.getElementById('auth-senha').value
    };

    if (!isLogin) data.nome = document.getElementById('reg-nome').value;

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            if (isLogin) {
                // Efeito visual de acesso concedido
                windowFrame.innerHTML = "<div class='content'><h2>ACCESS_GRANTED</h2><p>> Redirecting to Dashboard...</p></div>";
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1500);
            } else {
                alert("IDENTITY_CREATED: Please log in now.");
                location.reload();
            }
        } else {
            alert("ACCESS_DENIED: " + (result.message || "Invalid Credentials"));
        }
    } catch (error) {
        alert("SYSTEM_FAILURE: Connection Lost");
    }
});