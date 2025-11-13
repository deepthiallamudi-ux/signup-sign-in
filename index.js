function signUp(userName){
   
    arr=['ram','sita', 'laxman','hanuman']
     let flag=0
    for(i=0;i<arr.length;i++)
    {
        
        if(arr[i]==userName){
            console.log("User Alerdy Regidtered, Please Login")
            flag=1
        }
        
    }
    if(flag==0){
            arr.push(userName)
    console.log("Sign up successful, Please login")
            console.log(arr)
}
}

signUp("deepthi")