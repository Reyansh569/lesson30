function myFunction()
{
    var inpobj = document.getElementById("id1");
    if (!inpobj.checkValidity())
    {
        document.getElementById("result").innerHTML = inpobj.validationMessage;
    }
    else{
        document.getElementById("result").innerHTML = "Input Accepted";
    }
}