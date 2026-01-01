import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

import { createMaids, getMaid, updateMaid } from "../../services/MaidServices"


const CreateMaid = () =>{

const [name,setName] = useState("")
const [mobilenumber,setMobilenumber] = useState("")
const [pincode,setPincode] = useState("")       
const [skills,setSkills] = useState("")
const [charges,setCharges] = useState("")
const [experience,setExperience] = useState("")
const [aadhar,setAadhar] = useState("")
const navigator = useNavigate()
const {id} = useParams()



    function saveOrUpdateMaid(e){
        e.preventDefault()

        const maid = {name, mobilenumber, pincode, skills, charges, experience,aadhar}
        console.log("submitted",maid)

        if(id){
            updateMaid(id, maid).then((response)=>{
                console.log(response.data)
                navigator("/maid-accounts")
            }).catch((error)=>{
                console.error(error)
            })
        }else{
            createMaids(maid).then((response)=>{
                console.log(response.data)

                navigator("/maid-accounts")
            }).catch((error)=>{
                console.error(error)
            })
            }
  
    }

     useEffect(()=>{
        if(id){
            getMaid(id).then((response)=>{
                setName(response.data.name)
                setMobilenumber(response.data.mobilenumber)
                setPincode(response.data.pincode)
                setSkills(response.data.skills)
                setCharges(response.data.charges)
                setExperience(response.data.experience)
                setAadhar(response.data.aadhar)
            }).catch(error=>{
                console.error(error)
            })
        }
    },[id])
    
    function pagetitlee(){
        if(id){
            return <h2>Update Maid Account</h2>
        }else{
            return <h2>Create Maid Account</h2>
        }
    }


    return(
        <div className="container">
            <div className="row">
                <div className="card col-md-6 offset-md-3 offset-md-3">
                    <div className="card-header">
                        {
                            pagetitlee()
                        }
                    </div>
                    <div className="card-body">
                        <form>
                            <div className="form-group mb-3">
                                <label className="form-label">Name:</label>
                                <input 
                                    type="text"
                                    placeholder="Enter Maid Name"
                                    className="form-control"
                                    value={name}
                                    onChange={(e)=>setName(e.target.value)}
                                    ></input>
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Phone:</label>
                                <input 
                                    type="tel" 
                                    placeholder="Enter Maid Phone Number"
                                    className="form-control"
                                    value={mobilenumber}
                                    onChange={(e)=>setMobilenumber(e.target.value)}
                                    ></input>
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Pincode:</label>
                                <input 
                                    type="number"
                                    placeholder="Enter Pincode"
                                    className="form-control"
                                    value={pincode}
                                    onChange={(e)=>setPincode(e.target.value)}
                                    ></input>
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Skills:</label>
                                <input
                                type="text"
                                placeholder="Enter maid work"
                                value={skills}
                                className="form-control"
                                onChange={(e)=>setSkills(e.target.value)}
                                ></input>
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Charges:</label>
                                <input
                                type="number"
                                placeholder="Enter maid charges"
                                value={charges}
                                className="form-control"
                                onChange={(e)=>setCharges(e.target.value)}
                                ></input>
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Experience:</label>
                                <input
                                type="text"
                                value={experience}
                                onChange={(e)=>setExperience(e.target.value)}
                                className="form-control"
                                placeholder="Enter maid experience"
                                ></input>
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Aadhar:</label>
                                <input
                                type="text"
                                value={aadhar}
                                onChange={(e)=>setAadhar(e.target.value)}
                                className="form-control"
                                placeholder="Enter maid Aadhar"
                                ></input>
                            </div>
                            <div className="form-group mb-3">
                                <button className="btn btn-success" onClick={saveOrUpdateMaid}>Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default CreateMaid