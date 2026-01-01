import { useEffect, useState} from "react"
import { deleteUser, UserServices } from "../../services/UserServices"
import {  useNavigate } from "react-router-dom";


const UserAccounts = () =>{
    // const DummyData = [
    //     {
    //         "id":1,
    //         "name":"chandu",
    //         "email":"chandu123@gmail.com",
    //         "phone":1234567890,
    //         "role":"Car Washer"
    //     },
    //     {
    //         "id":2,
    //         "name":"siddu",
    //         "email":"siddu123@gmail.com",
    //         "phone":9876543210,
    //         "role":"House Cleaner"
    //     },
    //     {
    //         "id":3,
    //         "name":"chintu",
    //         "email":"chintu123@gmail.com",
    //         "phone":4567891230,
    //         "role":"ElectricianS"
    //     }
    // ]


    const [users,setUsers] = useState([])
    const navigator = useNavigate()

    useEffect(()=>{
       getAllUsers()
    },[])

    function getAllUsers(){
         UserServices().then((response)=>{
            setUsers(response.data)
        }).catch((error)=>{
            console.log(error)
        })
    }

    const adduser=()=>{
        
        navigator("/create-user")
    }

    
    
    function removeuser(id){
        console.log(id)

        deleteUser(id).then((response)=>{
            getAllUsers()
        }).catch((error)=>{
            console.error(error)
        })
    }

    function updateUser(id){
        navigator(`/edit-user/${id}`)
    }

    return(
        <div className="container">
            <div className="card " style={{marginTop:20}}>
                <div className="card-header" style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <h3>User Accounts</h3>
                    <button className="btn btn-primary" style={{marginRight:20}} onClick={adduser}>Create New User</button>
                </div>
                <div className="card-body">
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Pincode</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                users.map(user=>
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.mobile}</td>
                                        <td>{user.pincode}</td>
                                        <td>
                                            <button className="btn btn-info" style={{marginRight:10}} onClick={()=>updateUser(user.id)}>Edit</button>
                                            <button className="btn btn-danger" onClick={() => removeuser(user.id)}>Delete</button>
                                        </td>
                                    
                                        
                                    </tr>
                                )
                            }
                            <tr>

                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
        
        </div>
    )
}
export default UserAccounts