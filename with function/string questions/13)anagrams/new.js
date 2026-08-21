function Anagram(str1,str2){
    var answer=true;
    if(str1.length !==str2.length){
        answer=false;
    }
    else{
        for (var i=0 ; i<str1.length ; i++){
            var flag = false;

            for(var j=0; j<str2.length ; j++){
                if (str1[i] === str2[j]){
                    flag=true;
                    break;
                }
            }
            if(!flag){
                answer=false;
                break;
            }
        }
    }
    console.log(answer);
}
Anagram("listen", "silent");
Anagram("hi", "hello");