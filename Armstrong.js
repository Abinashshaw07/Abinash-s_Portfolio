let st;
document.getElementById("button4").onclick=function()
{
    myfunction2();
}
function myfunction2(st)
{st=document.getElementById("hey").value;
    let a=b=st;
    let s=0;
    let k=0;
    let rt;
    while(st!=0)
    {
        st=Math.floor(st/10);
        k++;
    }
while(a!=0)
    {
        rt=a%10;
        s=s+Math.pow(rt,k);
        a=Math.floor(a/10);
    }
    if(s==b)
    {
    console.log(alert("It is an Armstrong Number."))
    }
    else
    {
        console.log(alert("It is not an Armstrong Number."));
    }
}