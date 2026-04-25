const input = document.getElementById('input');
const send= document.getElementById('send');
const list = document.getElementById('list');
const del=document.getElementById('delete');
const tab=document.getElementById('tab');

let arr=localStorage.getItem("key")||[];
console.log(typeof arr);
if(typeof arr === 'string'){
arr=JSON.parse(arr);
}
function fixurl(url)
{
   if(url.trim().startsWith('http://')||url.trim().startsWith('https://'))
   {
       return url ;
   } if(url===''||url=== ''){
     return null;  }
     else{ return 'https://'+url;}
}

tab.addEventListener('click',function(){
    console.log(chrome.tabs);
  
    chrome.tabs.query({active:true,currentWindow:true},function(tabs){
         let fix=fixurl(tabs[0].url);
        list.innerHTML+=`<li><a href='${fix}' target='_blank'>${fix}</a></li>`;
        console.log(fix);
       
         arr.push(fix);
         localStorage.setItem("key",JSON.stringify(arr));
    })
   

    
    

})

function fun(value){

for(let i=0;i<arr.length;i++){
    
     list.innerHTML+=`<li><a href="${arr[i]}">${arr[i]}</a></li>`;
}

}

fun(arr);




del.addEventListener('dblclick',function(){
    arr=[];
    // url2=[];
    localStorage.clear();
    list.textContent='';
   
})
//localStorage.setItem('myLeads',JSON.stringify(arr));

send.addEventListener('click',function(){
   let fix= fixurl(input.value);
  if(!fix){return ;}
  
    arr.push(fix);
    localStorage.setItem("key",JSON.stringify(arr));
   
    
  list.innerHTML+=`<li><a href='${arr[arr.length-1]}' target='_blank'>${arr[arr.length-1]}</a></li>`;
 //list.innerHTML+=`<li><a href='www.google.com' target='_blank'>${input.value}</li>`;
    // list.innerHTML+="<li><a href='input.value' target='_blank'>"+input.value+"</li>";
    // //    let li = document.createElement('li'); this is the same as above but we are creating a new element and then appending it to the list
    // //    li.textContent=input.value;
    // //    list.append(li);
    // let li = document.createElement('li');
    // li.textContent=input.value;
    // list.appendChild(li);
    input.value='';
    console.log(arr);
    
    
})


