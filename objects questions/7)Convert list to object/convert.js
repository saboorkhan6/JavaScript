const users=[
    {id:1,name:"Aalim"},
    {id:2,name:"Zoya"}
];
var result={};
for (var value of users){
    result[value.id]=value;
}
console.log(result);