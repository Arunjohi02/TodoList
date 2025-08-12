                // Create And Calling A Fnction

        const submit = () => {

                    // Inisilice The Value

            let fname = document.getElementById('User-f-Name').value;
            let lname = document.getElementById('User-l-Name').value;
            let Mail = document.getElementById('User-Mail').value;
            let Phone = document.getElementById('User-number').value;

                    // printed the ivn data

            console.log(fname + ' ' + lname + ' ' + Mail + ' ' + Phone);

                    // Create the new ObjectFor Dummy  Useage

// step1:1

                    // And Assingn The Value to user values

                // firstname And Last name concadinate

            let fulname=fname+" "+lname;

            if(fname===""){
                
                if(lname===""){

                if(Mail===""){

                    if (Phone==="") {
                        let newData =
                                {
                                    Fname: fulname,
                                    mail: Mail+"@gmail.com",
                                    phone: Phone
                                }
                    }else{
                        alert("Plese Enter your Phone number")        
                    }
                }else{
                    alert("Plese Fill your Mail corrctley")    
                }
        
            }else{
                alert("Plese Fill your Details")
            }
        }

           

// step:2
                // Printed The Dummy Object

            console.log(newData);

            // Old Object

            console.log('old --------', userList);

// Step:3       

                // Push the  new Values for User    

            userList.push(newData)

                // NEW Object

            console.log('new --------', userList);

            render();     // Calling the Nxt Function

            document.getElementById('User-f-Name').value='';
            document.getElementById('User-l-Name').value='';
            document.getElementById('User-Mail').value='';
            document.getElementById('User-number').value='';

        }
        


        // The Reset Function

        const reset=()=>{

            document.getElementById('User-f-Name').value='';
            document.getElementById('User-l-Name').value='';
            document.getElementById('User-Mail').value='';
            document.getElementById('User-number').value='';

        }

        // reset()

        

        let userList = [

            //User defined List

        ];

        const Delete = (index) =>{
            
            console.log('dell-----',index);
            
            userList.splice(index,1);

            render();
            alert("Delete Successfully")
        }

        // The main Function of Value insertioion
        
        const render = () => {
            document.getElementById('userDetails').innerHTML = userList.map((data, index) => {
                return `<tr>
                                    <th>${index + 1}</th>
                                    <td>${data.Fname}</td>
                                    <td style="transform: scale(.8);">${data.mail}</td>
                                    <td maxlength="10">${data.phone}</td>
                                    <td ><button type="submit" class="btn btn-primary" onclick="Edit()">Edit</button></td>
                                    <td ><button type="submit" class="btn btn-danger" onclick="Delete()" style="width:7vw;">Delete</button></td>
                                </tr>`

            }).join('');
        }
        render();