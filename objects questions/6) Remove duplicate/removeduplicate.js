const users=[
    {id:1,name:"A"},
    {id:2,name:"B"},
    {id:1,name:"A Updated"}
];
var checked={};
for(var value of users){
    checked[value.id]=value;
}
console.log(checked);
