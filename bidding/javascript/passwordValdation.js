function passwordValidation(password) {

    const cap = new RegExp('(?=.*[A-Z])');
    const small = new RegExp('(?=.*[a-z])');
    const number = new RegExp('(?=.*[0-9])');
    const symbol = new RegExp('(?=.*[!@#\$%/&])');
    const length = new RegExp('(?=.{8,})');

    (cap.test(password)) ? console.log("true") : console.log("false");
    (small.test(password)) ? console.log("true") : console.log("false");
    (number.test(password)) ? console.log("true") : console.log("false");
    (symbol.test(password)) ? console.log("true") : console.log("false");
    (length.test(password)) ? console.log("true") : console.log("false");
}