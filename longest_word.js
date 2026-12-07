let ll;
document.getElementById("button8").onclick=function()
{
    myfunctioni();
}
function myfunctioni()
{let p=0;let z;let io=[];let m=0;
    ll=document.getElementById("pyramid2").value;
    ll=ll.toUpperCase();
    ll=" "+ll+" ";
    let i=0;
    for(i=0;i<ll.length;i++)
    {
    let ch=ll.charAt(i);
    if(ch==' ')
    {
z=ll.substring(p+1,i);
 io[m]=z;
 m++;
p=i;
    }}
for(let s=0;s<m;s++)
    {
 for(let k=0;k<m-1;k++)
{
if(io[k].length < io[k+1].length)
{
    io[k]=io[k+1];
}}}
console.log(alert("The longest word in the given sentence is : "+io[0]));
}