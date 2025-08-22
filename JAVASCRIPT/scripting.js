function showMessage()
{
    let now=new Date();
    let hour = now.getHours();
    let message="";
    if(hour<12){
        message="Good Morning!"
    }
    else if(hour<18){
        message="Good Afternoon!"
    }
    else{
        message="Good Evening!"
    }
document.getElementById("clockhours").innerText=message;
}
showMessage();