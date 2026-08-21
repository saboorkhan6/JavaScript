function reverseEachWord(str){
    var word =str.split(" ");
    var result=[];
    for (var i=0; i<word.length;i++){
        var reversed=word[i].split("").reverse().join("");
        result.push(reversed);
    }
    console.log(result);
}
reverseEachWord("I love JavaScript");
reverseEachWord("madam");
//doubt:how to remove '' and ,