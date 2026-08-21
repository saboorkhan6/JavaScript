function palindrome(str){
    var reversed = str.split('').reverse(). join("");
    console.log(str === reversed);
}
palindrome("madam");
palindrome("hello");