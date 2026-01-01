import { useEffect, useState } from "react";
import { addUser, editUser, getUser } from "../../services/UserServices";
import { useNavigate, useParams } from "react-router-dom";

const CreateUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [pincode, setPincode] = useState("");
  const navigator = useNavigate()
  const {id} = useParams()


  function saveOrUpdateUser(e){
    
    e.preventDefault();

    const user = {name, email, mobile, pincode}
    console.log("submitted",user)

    if(id){
        editUser(id,user).then((response)=>{
            console.log(response.data)
            navigator('/user-accounts')
        }).catch(error=>{
            console.error(error)
        })

    }else{
        addUser(user).then((response) => {
        console.log(response.data);
        
        navigator("/user-accounts")
    }).catch(error=>{
        console.error(error)
    })
    }
    
  }

    useEffect(()=>{
        if(id){
            getUser(id).then((response)=>{
                setName(response.data.name)
                setEmail(response.data.email)
                setMobile(response.data.mobile)
                setPincode(response.data.pincode)
            }).catch(error=>{
                console.error(error)
            })
        }
    },[id])


  function pagetitle(){
    if(id){
        return <h2>Edit-User</h2>
    }else{
        return <h2>Create New User</h2>
    }
  }


  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3" style={{marginTop:10}}>
          <div className="card-header">
            {
                pagetitle()
            }
          </div>
          <div className="card-body">
            <form>
              <div className="form-group mb-3">
                <label className="form-label">Name:</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  className="form-control"
                  onChange={(e)=>setName(e.target.value)}
                ></input>
              </div>
              <div className="form-group mb-3">
                <label className="form-label">Email:</label>
                <input
                  type="email"
                  placeholder="Enter your Email"
                  value={email}
                  className="form-control"
                  onChange={(e)=>setEmail(e.target.value)}
                ></input>
              </div>
              <div className="form-group mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  placeholder="Enter your Phone number"
                  className="form-control"
                  value={mobile}
                  onChange={(e)=>setMobile(e.target.value)}
                ></input>
              </div>
              <div className="form-group mb-3">
                <label className="form-label">Pincode</label>
                <input
                  type="number"
                  placeholder="Enter your Pincode"
                  className="form-control"
                  value={pincode}
                  onChange={(e)=>setPincode(e.target.value)}
                ></input>
              </div>
              <div className="form-group mb-3">
                <button className="btn btn-success" onClick={saveOrUpdateUser}>Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;



