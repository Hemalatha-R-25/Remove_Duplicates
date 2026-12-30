let x = [10, 20, 30, 10, 40, 20, 50];

let unique = [];

for(let i = 0; i < x.length; i++)
{
    if(!unique.includes(x[i]))
    {
        unique.push(x[i]);
    }
}
document.getElementById("src").innerHTML="Thhe original array: "+x;
document.getElementById("rsl").innerHTML="The array after removing the duplicates: "+ unique;