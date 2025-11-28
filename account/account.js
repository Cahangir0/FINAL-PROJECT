document.addEventListener('DOMContentLoaded', (event) => {
    const storedUserJSON = localStorage.getItem('registeredUser');
    if (storedUserJSON) {
        const storedUser = JSON.parse(storedUserJSON);
        const nameElement = document.getElementById('userName');
        if (nameElement) {
            nameElement.textContent = storedUser.name;
        }
        const surnameElement = document.getElementById('userSurname');
        if (surnameElement) {
            surnameElement.textContent = storedUser.surname;
        }
        const emailElement = document.getElementById('userEmail');
        if (emailElement) {
            emailElement.textContent = storedUser.email;
        }
        const usernameElement = document.getElementById('userUsername');
        if (usernameElement) {
            usernameElement.textContent = storedUser.username;
        }      
    } else {
        alert('Данные аккаунта не найдены. Пожалуйста, войдите в систему.');
    }
});