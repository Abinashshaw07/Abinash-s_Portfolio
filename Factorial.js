let m;
document.getElementById("button1").onclick=function()
{
    myfunctiono();
}
function myfunctiono()
{m=document.getElementById("hulka").value;
 let k=1;
        for(let i=1;i<=m;i++)
        {
            k=k*i;
        }
        alert("The factorial of "+m+" is "+k);
    }