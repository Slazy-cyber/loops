// for (let i=99; i>0; i--) {
//     console.log(i);
    
        
// }

for (let i = 99; i >= 0; i--) {
console.log(i)
        if (i >=1) {
show.innerHTML += `${i} bottles of beer on the wall, ${i} bottles of beer.<br> Take one down and pass it around, ${i-1} bottles of beer on the wall.<br><br>`;
        }else{
show.innerHTML += `No more bottles of beer on the wall, no more bottles of beer.<br> Go to the store and buy some more, 99 bottles of beer on the wall.<br><br>`;
        }
}