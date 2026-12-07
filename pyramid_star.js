
let xx;
let yu1=0;

document.getElementById("button6").onclick=function()
{
    myfunction2();
}
function myfunction2()
{
xx=document.getElementById("pyramid").value;
for(let i=0;i<xx;i++)
		{let rr="";let sto="";
			for(let j=0;j<=xx-i;j++)
			{
                rr+=" ";
            }
			for(let k=0;k<=yu1;k++)
			{
            sto+="* ";
            }
		if(yu1==xx)
		{
			break;
		}
			yu1++;
            console.log(rr+sto);
		}
    }