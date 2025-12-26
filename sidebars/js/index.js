let sideBarId = document.getElementById("sideBarId");
 document.addEventListener("DOMContentLoaded", () => {
        if(localStorage.getItem("isSmall") === "yes"){
            sideBarId.classList.add('small-sidebar')
        }else{
            sideBarId.classList.remove('small-sidebar')
        }
    })

const toggleSideBar = () => {
    // this codes for the reloead page logic
   


  // and this codes for the button logic

  if (localStorage.getItem("isSmall") === "yes") {
    localStorage.setItem("isSmall", "no");
    sideBarId.classList.remove("small-sidebar");
  } else {
    localStorage.setItem("isSmall", "yes");
    sideBarId.classList.add("small-sidebar");
  } 
};
