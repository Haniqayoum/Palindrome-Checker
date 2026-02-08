function palindromeChecker() {
    var input = document.getElementById("input").value;
    var reverse = "";
    for( var i = input.length - 1; i >= 0; i--){
        reverse +=input[i];
    }
    if (input === reverse) {
        document.getElementById("error").innerHTML = "The word is a palindrome.";
    } else {
         document.getElementById("error").innerHTML = "The word is not a palindrome.";
    }
    document.getElementById("input").value="";
    document.getElementById("button").disabled=true;
}
