let x;
document.getElementById("button").onclick=function()
{
    myfunction();
}
function myfunction()
{x=document.getElementById("hell").value;
    let i=2;let a=[x];
    let s=0;
   for(;;)
    {
        for(;;)
    {
        if(prime(i)==true)
        {
            a[s]=i;
            s++;
        }
i++;
if(x==s)
{
    console.log(alert("The "+x+"th prime number is "+a[x-1]));
    break;
        }
    }
    console.log("");
    break;
}}
function prime(n)
{let c=0;
    for(let i=1;i<=n;i++)
    {
        if(n%i==0)
        {
        c=c+1;
    }}
    if(c==2)
    {
        return true;
    }
}