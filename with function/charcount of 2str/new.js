function charCount(str){
    var empty={};
    for (var i=0;i<str.length; i++){
        var char =str[i];
        if(empty[char]){
            empty[char]=empty[char]+1;
        }
        else{
            empty[char]=1;
        }
    }
    console.log(empty);
}
charCount("JavaScript");
charCount("llidaadaww");