function LongestWord(str){
    var words = str.split(" ");
    var longest = "";
    for (var i = 0; i<words.length ; i++){
        if (words[i].length>longest.length){
            longest = words[i];
        }
    }
    console.log(longest);
}
LongestWord("I love programming");
