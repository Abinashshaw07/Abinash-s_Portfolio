let lp;
document.getElementById("button9").onclick=function()
{
myfunctioni();
}
function myfunctioni()
{let p=0;let z;let io=[];let m=0;let s="";let stio="";
lp=document.getElementById("pyramid3").value;
lp=" "+lp+" ";
let i=0;
for(i=0;i<lp.length;i++)
{
let ch=lp.charAt(i);
if(ch==' ')
{
z=lp.substring(p+1,i);
z=reverse(z);
stio=stio+z+" ";
m++;
p=i;
}}
console.log(alert("The reverse String is : "+stio));
}
function reverse(zz)
{let kk="";
for(let u=0;u<zz.length;u++)
{
kk=zz.charAt(u)+kk;
}
return kk;
}