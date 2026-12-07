let l;
document.getElementById("button7").onclick=function()
{
    myfunction3();
}
function myfunction3()
{l=document.getElementById("pyramid1").value;
    let ap=[l];
    let c;
    let a=0;
    let b=1;
      console.log(a);
      console.log(b);
    for(let i=0;i<l;i++)
    {
c=a+b;
ap[i]=c;
a=b;
b=c;
    }
    for(let k=0;k<l;k++)
    {
        console.log(ap[k]);
    }
}