document.addEventListener('DOMContentLoaded', (event) => {

    const registerButton = document.getElementById('registerBtn');

    if (registerButton) {
        registerButton.addEventListener('click', registerUser);
    }

    function registerUser() {
        const name = document.getElementById('name').value.trim();
        const surname = document.getElementById('surname').value.trim();
        const email = document.getElementById('email').value.trim();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        if (!name || !surname || !email || !username || !password) {
            alert('Пожалуйста, заполните все поля!');
            return; 
        }
        const userData = {
            name: name,
            surname: surname,
            email: email,
            username: username,
            password: password 
        };
        localStorage.setItem('registeredUser', JSON.stringify(userData));
        alert('Аккаунт успешно создан! Теперь вы можете войти.');
        window.location.href = '/Log in/login.html'; 
    }
});