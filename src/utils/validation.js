function isEmailValid(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isPhoneNumberValid(phone) {
   
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
}

module.exports = {
    isEmailValid,
    isPhoneNumberValid
};