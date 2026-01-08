const menu =document.getElementById('menu');
const naviBar =document.getElementById('navbar');
const close =document.getElementById('close') ;
console.log(menu);
console.log(naviBar);

if(menu){
    menu.addEventListener('click',() =>{

        naviBar.classList.add('active');
    })
}
if(close){
    close.addEventListener('click',() =>{
        naviBar.classList.remove('active');
        
       
    })
}