let o;
document.getElementById("button5").onclick=function()
{
mypalin();
}
function mypalin(o)
{o=document.getElementById("string1").value;
    let mk="";
    for(let i=0;i<o.length;i++)
    {
mk=o.charAt(i)+mk;
    }
        console.log(alert("The reverse string of "+o+" is "+mk));
    }