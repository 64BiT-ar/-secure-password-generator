

function gen(){

    let check_LC = document.getElementById("lowerCase");
    let check_UC = document.getElementById("upperCase");
    let check_NUM = document.getElementById("numbers");
    let check_SYM = document.getElementById("symbols");

    let result = document.getElementById("output");

    const isLowerCase = check_LC.checked;
    const isUpperCase = check_UC.checked;
    const isNumbers   = check_NUM.checked;
    const isSymbols   = check_SYM.checked;

    if(!(isLowerCase || isUpperCase || isNumbers || isSymbols)){
        result.value="Are you kidding?";
        console.log("Select at least 1 checkbox");
    }
    else{
        const lowerCase = "abcdefghijklmnopqrstuvwxyz";
        const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbers = "0123456789";
        const symbols = "!@$-+=_^&";

        let allowdChars = "";
        allowdChars += isLowerCase? lowerCase:"";
        allowdChars += isUpperCase? upperCase:"";
        allowdChars += isNumbers? numbers:"";
        allowdChars += isSymbols? symbols:"";

        const passwordLength = 12;
        let range = allowdChars.length;
        let password = "";

        for(let i=0 ; i<passwordLength; i++){
            let rand = Math.floor(Math.random() * range);
            password+=allowdChars[rand];
        }

        result.value=password;
        console.log(password);
    }
}