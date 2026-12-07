let mo;
document.getElementById("mybutton").onclick=function()
{
    search2();
}
function search2()
{mo=document.getElementById("labler").value;
    if(mo==" ")
    {
    console.log(alert("Welcome"));
}
else
{
    console.log(alert("No items Match your Search"));
}
}