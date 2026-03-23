// const inputSlider = document.querySelector("[data-lengthslider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const inputSlider = document.querySelector("[data-lengthslider]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-CopyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const generateBtn = document.querySelector(".generateButton");
const indicator = document.querySelector("[data-indicator]");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols ='~`!@#$%^&*()_-+={[}]|:;"<,>.?/';

let password = "";
let passwordLength = 10;
let checkCount = 0;
// handleSlider();

// strngth strength circle color to gray
setIndicator("#ccc");

//set password length 
function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
    // slider set karte time selected part is blue and rest is black *******impotant  
    const min = inputSlider.min;
    const max = inputSlider.max;
    // ***********imp new think  
    inputSlider.style.backgroundSize = ( (passwordLength-min)*100/(max-min)) +"% 100%"

}

function setIndicator(color) {
    indicator.style.backgroundColor = color;
    // shadow add bhai shab colour falana ***********************
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
} 

function generateRandomNumber(){
    return getRndInteger(0, 9);
}

function generateLowerCase() {
    return String.fromCharCode(getRndInteger(97, 123));
}

function generateUpperCase() {
    return String.fromCharCode(getRndInteger(65, 91));
}

function generateSymbol(){
    const randNum = getRndInteger(0, symbols.length);
    return symbols.charAt(randNum);
}

function calcStrength(){
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolsCheck.checked) hasSym = true;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setIndicator("#0f0");
    }else if (
        (hasUpper || hasLower) && (hasNum || hasSym) && passwordLength >= 6
    ) {
        setIndicator("#ff0");
    } else {
        setIndicator("#f00");
    }
}


async function copyContent(){
    try{
        await navigator.clipboard.writeText(passwordDisplay.value); //navigation .clipboard se password copy ho jata ha 
        copyMsg.innerText = "copied";
    }
    catch(e){
        copyMsg.innerText = "Failed";
    }
    //to make copy wala span visible 
    copyMsg.classList.add("active");

    setTimeout( () => {
        copyMsg.classList.remove("active");
    },2000);


}

function shufflepassword(array){
    //fisher yates method
    for (let i = array.length - 1; i > 0 ; i--){
        //random j, find out using random function 
        const j = Math.floor(Math.random() * ( i + 1));
        //swap nunmber at i index and j index
        const temp = array[i];
        array[i] = array[i];
        array[j] = array[j];
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;

}


function handlecheckBoxChange(){
    checkCount = 0;
    allCheckBox.forEach( (checkbox) =>{
        if(checkbox.checked)
            checkCount++;
    });
    // special condition 

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();

    }
}
allCheckBox.forEach( (checkbox) => {
    checkbox.addEventListener('change', handlecheckBoxChange);
})

function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
    // slider set karte time selected part is blue and rest is black *******impotant  
    const min = inputSlider.min;
    const max = inputSlider.max;
    // ***********imp new think  
    inputSlider.style.backgroundSize = ( (passwordLength-min)*100/(max-min)) +"% 100%"
}


inputSlider.addEventListener('input',(e) =>{
    passwordLength= e.target.value; //update the variable with the slider new position 
    handleSlider(); //update the number shone in a screen 
});

copyBtn.addEventListener('click',() =>{
    if(passwordDisplay.value){
        copyContent();
    }
});

generateBtn.addEventListener('click', () =>{

    //none of the checkbox are selected
    if( checkCount <= 0)
         return ;

    if(passwordLength < checkCount ){
        passwordLength = checkCount;
        handleSlider();
    }

    // let start to find new password
    console.log("starting the journery");  
    //remove old password
    passsword = "";

    //let put the first are mensed first the staff mentioned by checkbox

//     if (uppercaseCheck.checked){
//         password += generateUpperCase();
//     }
  
//    if (lowercaseCheck.checked){
//         password += generatelowerCase();
//     }
  
//    if (numbersCheck.checked){
//         password += generateRendomNumber();
//     }
  
//    if (symbolsCheck.checked){
//         password += generateSymbol();
//     }


    let funcArr = [];

    if(uppercaseCheck.checked)
        funcArr.push(generateUpperCase);

    if(lowercaseCheck.checked)
        funcArr.push(generateLowerCase);

    if(numbersCheck.checked)
        funcArr.push(generateRandomNumber); 
    
    if(symbolsCheck.checked)
        funcArr.push(generateSymbol);

    // compulsory addition 
    for(let i = 0; i < funcArr.length; i++){
        password += funcArr[i]();

    }
    console.log("compulsory addition done ");

    // remaining addition 
    for(let i = 0; i<passwordLength-funcArr.length ; i++){
        let randIndex = getRndInteger(0, funcArr.length);
        console.log("randIndex" + randIndex);

        password += funcArr[randIndex]();
    }
    console.log("Remaining addition done ");

    //shuffle the password 
    password = shufflepassword(Array.from(password));
    console.log("Shuffling done ");

    //show in UI
    passwordDisplay.value = password;
    console.log("UI addition done ");

    //calculate strength 
    calcStrength();

    handleSlider();
    
});










