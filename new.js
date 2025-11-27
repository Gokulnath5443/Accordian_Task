const btn = document.querySelectorAll("button");
const para = document.querySelectorAll("article");

for(let i=0; i<btn.length; i++){
    btn[i].addEventListener("click", ()=>{
        for(let k=0; k<para.length; k++){
            if(para[k] != para[i]){
                para[k].classList.remove("show");
            } else {
                para[i].classList.toggle("show");
            }
        }
    });
}