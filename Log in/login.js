document.addEventListener('DOMContentLoaded', (event) => {
    const loginButton = document.getElementById('loginBtn');

    if (loginButton) {
        loginButton.addEventListener('click', handleLogin);
    }

    function handleLogin() {
        const enteredUsername = document.getElementById('username').value.trim();
        const enteredPassword = document.getElementById('password').value.trim();
        const storedUserJSON = localStorage.getItem('registeredUser');

        if (!storedUserJSON) {
            alert('Нет зарегистрированных пользователей Пожалуйста, сначала зарегистрируйтесь');
            return;
        }

        const storedUser = JSON.parse(storedUserJSON);
        console.log("--- DEBUG INFO ---");
        console.log("Введено имя пользователя:", enteredUsername);
        console.log("Введен пароль:", enteredPassword);
        console.log("Сохраненное имя пользователя:", storedUser.username);
        console.log("Сохраненный пароль:", storedUser.password);
        console.log("Результат сравнения логинов:", enteredUsername === storedUser.username);
        console.log("Результат сравнения паролей:", enteredPassword === storedUser.password);
        console.log("------------------");


        if (enteredUsername === storedUser.username && enteredPassword === storedUser.password) {
            
            alert('Вход выполнен успешно! Добро пожаловать!');
            localStorage.setItem('isLoggedIn', 'true');

            window.location.href = '/index.html'; 
            
        } else {
            alert('Ошибка входа: Неверный логин или пароль.');
        }
    }
});