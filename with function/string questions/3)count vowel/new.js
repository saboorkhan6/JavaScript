function countVowels(str){
    var vowels="a,e,i,o,u";
    var count=0;
    var chars= str.split("");

    for(var i=0; i<chars.length; i++){
        if(vowels.includes(chars[i])){
            count++
        }
    }
    console.log(count);
}
countVowels("javascript");