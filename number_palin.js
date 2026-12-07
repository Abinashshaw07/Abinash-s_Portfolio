let op;
document.getElementById("button3").onclick=function()
{
    display();
}
function display()
{op=document.getElementById("mybad").value;
    let a=op;
    let r;
    let s=0;
    while(a!=0)
    {
        r=a%10;
        s=(s*10)+r;
        a=Math.floor(a/10);
    }
  if(s==op)
  {
    console.log(alert(op+" "+"is a palindrome Number"));
  }
  else
  {
    console.log(alert(op+" "+"is not a palindrome number"));
  }
}