function prime(xxx)
{let c=0;let jh=false;
for(let i=0;i<=xxx;i++)
{
    if(xxx%i==0)
    {
        c=c+1;
    }
}
if(c==2)
{
    jh=true;
}
return jh;
    }
function palin(a)
{let tj=false;
    let op2=a;
    let r;
    let s=0;
    while(a!=0)
    {
        r=a%10;
        s=(s*10)+r;
        a=Math.floor(a/10);
    }
    if(s==op2)
    {
tj=true;
    }
    return tj;
}
let op1;
document.getElementById("button10").onclick=function()
{
    main();
}
function main()
{
    op1=document.getElementById("pyramid4").value;
    if(prime(op1)==true && palin(op1)==true)
    {
        console.log(alert("The number is a prime-palin number"));
    }
    else
        {
      console.log(alert("The number is not a prime-palin number"));
    }

}