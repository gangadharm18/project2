window.addEventListener("load",()=>{
    let savedexpences=JSON.parse(localStorage.getItem("expences"))||[];
    savedexpences.forEach(exp => renderexpence(exp.expid,exp.amt,exp.descreption,exp.type));

})





let inputamt=document.getElementById("input-amt");
let inputdescreption=document.getElementById("input-descreption");
let select=document.getElementById("expence-type")
let expence_list=document.getElementById("list");
let expbtn=document.getElementById("expencebtn");

expbtn.addEventListener("click",()=>{
    let amt=inputamt.value.trim();
    if(!amt || isNaN(amt)||Number(amt)<=0){
        alert("Please enter a valid amount greater than 0");
        return;
    }
        
    let descreption=inputdescreption.value;
    if(!descreption.trim()){ 
        alert("Please enter a description"); 
        return;
     }
    let type=select.value;
    let expid=Date.now();
    renderexpence(expid,amt,descreption,type)
    
    let savedexpences=JSON.parse(localStorage.getItem("expences"))||[];
    savedexpences.push({expid,amt,descreption,type})
    localStorage.setItem("expences",JSON.stringify(savedexpences))

})

function renderexpence(id,amt,descreption,type){
     let li=document.createElement("li");
    

    let p=document.createElement("p");
    p.innerText=amt+" "+descreption+" "+type;
    p.style.display="inline";
    p.style.fontSize="18px"
    p.style.marginRight="18px"

    let editbtn=document.createElement("button");
    editbtn.textContent="Edit";
    editbtn.type="button";
    editbtn.style.backgroundColor="purple"
    editbtn.style.color="white"
    editbtn.style.fontWeight="bold";
    editbtn.style.marginLeft="10px"
    
    editbtn.addEventListener("click",()=>{
        li.innerHTML="";
        let newamt=document.createElement("input");
        newamt.value=amt;
           

        let newdescreption=document.createElement("input");
        newdescreption.value=descreption;

        let newselect=document.createElement("select");
        for(let i=0;i<select.options.length;i++){
            let option=select.options[i].cloneNode(true);
            newselect.appendChild(option);
        }
        newselect.value=type;

        let updatebtn=document.createElement("button");
        updatebtn.textContent="Update";
        updatebtn.type="button";
         updatebtn.style.backgroundColor="green"
        updatebtn.style.color="white"
        updatebtn.style.fontWeight="bold";
        updatebtn.style.marginLeft="10px"

        // Update
        updatebtn.addEventListener("click",()=>{
            if(!newamt.value || isNaN(newamt.value)||Number(newamt.value)<=0){
            alert("Please enter a valid amount greater than 0");
            return;
            }
            if(!newdescreption.value.trim()){ 
                alert("Please enter a description"); 
                return; 
            }
            let savedexpences=JSON.parse(localStorage.getItem("expences"))||[];
            let updatedexpence=savedexpences.map((exp)=>{
                if(exp.expid===id){
                    return{
                        expid:id,
                        amt:newamt.value,
                        descreption:newdescreption.value,
                        type:newselect.value
                        
                    }
                }
                return exp;
            })
            localStorage.setItem("expences",JSON.stringify(updatedexpence))
            

            li.innerHTML="";
            
            let p=document.createElement("p");
            
            p.style.display="inline";
            p.style.fontSize="18px"
            p.style.marginRight="18px"
            p.innerText=newamt.value+" "+newdescreption.value+" "+newselect.value;

            li.appendChild(p);
            li.appendChild(editbtn);
            li.appendChild(deletebtn)

        })

        
        
        li.appendChild(newamt);
        li.appendChild(newdescreption);
        li.appendChild(newselect);
        li.appendChild(updatebtn);
        

    })

    let deletebtn=document.createElement("button");
    deletebtn.textContent="delete";
    deletebtn.type="button";
    deletebtn.style.backgroundColor="red"
    deletebtn.style.color="white"
    deletebtn.style.fontWeight="bold";
    deletebtn.style.marginLeft="10px"

    deletebtn.addEventListener("click",()=>{
        let savedexpences=JSON.parse(localStorage.getItem("expences"))||[];
        let newsavedexpences=savedexpences.filter(item=>{
           return item.expid!==id;
        })
        localStorage.setItem("expences",JSON.stringify(newsavedexpences))


        li.remove();


    })

    li.appendChild(p);
    li.appendChild(editbtn)
    li.appendChild(deletebtn)
    expence_list.appendChild(li)
}