function generate(){
    const shapeName=document.querySelector('input[name="shape"]:checked');
    const count=Number(document.getElementById("number").value);
    const output=document.getElementById("output");
    if (!shapeName) {
    alert("Please select a shape!");
    return;
    }
    if (!count) {
    alert("Please select a number!");
    return;
  }
    output.innerHTML = "";
    for (let i = 0; i < count; i++) {
    const shapeDiv = document.createElement("div");
    shapeDiv.style.display = "inline-block";
    shapeDiv.style.margin = "5px";
     shapeDiv.style.marginTop="100px";
     
    if (shapeName.value === "circle") {
      shapeDiv.style.width = "50px";
      shapeDiv.style.height = "50px";
      shapeDiv.style.background = "red";
      shapeDiv.style.borderRadius = "50%";
      shapeDiv.style.boxShadow = "5px 5px 10px";
      

      
    } 
 else if (shapeName.value === "square") {
      shapeDiv.style.width = "50px";
      shapeDiv.style.height = "50px";
      shapeDiv.style.background = "blue";
      shapeDiv.style.boxShadow = "5px 5px 10px";
    } 
    else if(shapeName.value === "rectangle") {
      shapeDiv.style.width = "120px";
      shapeDiv.style.height = "60px";
      shapeDiv.style.background = "purple";
      shapeDiv.style.boxShadow = "5px 5px 10px";
    }


   output.appendChild(shapeDiv);
  }
}
