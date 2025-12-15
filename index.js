// Get Widht & Height Text 
const widhtSize = document.getElementById('widhtSize');
const heightSize = document.getElementById('heightSize');

// Create Update Info Function 
const updateInfo = () => {
    widhtSize.textContent =  window.innerWidth; 
    heightSize.textContent = window.innerHeight; 
}

// Default 
updateInfo(); 

window.addEventListener('resize', () => {
    updateInfo(); 
}); 

// Get All Window Actions Buttons 
const alertBtn = document.getElementById('alertBtn'); 
const confirmBtn = document.getElementById('confirmBtn');
const promptBtn  = document.getElementById('promptBtn'); 
const reloadBtn = document.getElementById('reloadBtn');

// Get Interaction Result Wrapper 
const intearctionResult = document.getElementById('interactionResult');

// Default 
intearctionResult.innerHTML = `<p class="text-slate-500">No Interaction Yet<p>`; 

// Alert Function Button 
const windowAlert = () => {
    // Show Alert
    alert("🔔 Hello, this is an alert from Window Playground!"); 

    // Change Interaction Result Style
    intearctionResult.classList.remove("border-dotted" , "bg-[#F3F2ED]" , "border-gray-500"); 
    intearctionResult.classList.add("bg-[#34B169]/15" , "border-[#34B169]");
    
    // Change Content 
    intearctionResult.innerHTML = ``; 
    intearctionResult.innerHTML = `<p class="text-[#34B169]">Alert Displayed<p>`; 
}

// Confirm Function Button
const windowConfirm = () => {
    // Show Alert
    const answer = confirm("Please choose Yes or No"); 

    if(answer) {
        // Change Interaction Result Style
        intearctionResult.classList.remove("border-dotted" , "bg-[#F3F2ED]" , "border-gray-500"); 
        intearctionResult.classList.add("bg-[#34B169]/15" , "border-[#34B169]");
        
        // Change Content 
        intearctionResult.innerHTML = ``; 
        intearctionResult.innerHTML = `<p class="text-[#34B169]">You Press Yes ✅<p>`; 
    }else {
        // Change Interaction Result Style
        intearctionResult.classList.remove("border-dotted" , "bg-[#F3F2ED]" , "border-gray-500"); 
        intearctionResult.classList.add("bg-[#34B169]/15" , "border-[#34B169]");
        
        // Change Content 
        intearctionResult.innerHTML = ``; 
        intearctionResult.innerHTML = `<p class="text-[#34B169]">You Press No ❌<p>`;    
    }
}

// Prompt Function Button 
const windowPrompt = () => {
    const name = prompt("✍️ Who's Your Name ?", "Ynhaein88");
    
    if(name) {
        // Change Interaction Result Style
        intearctionResult.classList.remove("border-dotted" , "bg-[#F3F2ED]" , "border-gray-500"); 
        intearctionResult.classList.add("bg-[#34B169]/15" , "border-[#34B169]");
        
        // Change Content 
        intearctionResult.innerHTML = ``; 
        intearctionResult.innerHTML = `<p class="text-[#34B169]">Halo, ${name} 👋<p>`; 
    }else {
        // Change Interaction Result Style
        intearctionResult.classList.remove("border-dotted" , "bg-[#F3F2ED]" , "border-gray-500"); 
        intearctionResult.classList.add("bg-[#34B169]/15" , "border-[#34B169]");
        
        // Change Content 
        intearctionResult.innerHTML = ``; 
        intearctionResult.innerHTML = `<p class="text-[#34B169]">Prompt Canceled<p>`; 
    }
}

// Create All Butto Event 
alertBtn.addEventListener("click", windowAlert); 
confirmBtn.addEventListener("click", windowConfirm); 
promptBtn.addEventListener("click", windowPrompt);
reloadBtn.addEventListener("click", () => {window.location.reload(false)}) 