function login(password,userName){
   
    arr=['ram','sita', 'laxman','hanuman']
     let flag=0
    for(i=0;i<arr.length;i++)
    {
        
        if(arr[i]==userName && password==='Emp@123'){
            console.log("login Successful")
            flag=1
            break
            
        }
        else if(arr[i]==userName && password!='Emp@123'){
            console.log("Wrong Password")
            flag=1
        }
            
        }
        if(flag==0){
            console.log("User Not Found , Please sign up")
        }
    }

login('hgfhj','ghjkl;')
login('Emp@123','sita')
login('Emp@12mm3s','sita')