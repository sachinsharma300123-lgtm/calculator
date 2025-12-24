
// function box(num){
// if(num>=1){
//     for(i=1;i<=num;i++){
//         pat="";
//         for(j=1;j<=i;j++){
//             pat=pat+" *"
//         }
//         console.log(pat)
//     }
// }
// }
// box(5)

function sub(num){
if(num>=1){
    for(i=1;i<=num;i++){
        pat=""
        for(j=0;j<=num-i;j++){
            pat=pat+" #"
        }
        console.log(pat)
    }
}
}
sub(5)