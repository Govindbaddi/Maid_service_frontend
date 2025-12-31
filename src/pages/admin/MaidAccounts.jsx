import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { listMaid, deleteMaid } from "../../services/MaidServices"

const MaidAccounts = () => {
    const [maids,setMaids] = useState([])
    const navigator = useNavigate()

    useEffect(()=>{
        getAllMaids()
    },[])
    
    function getAllMaids(){
        listMaid().then((response)=>{
            setMaids(response.data)
        }).catch(error=>{
            console.error(error)
        })
    }

    function handleCreateMaid(){
        navigator("/create-maid")
    }

    function removeMaid(id){
        console.log(id)
        
        deleteMaid(id).then((response)=>{
            getAllMaids()
        }).catch((error)=>{
            console.error(error)
        })
    }

    function updateMaid(id){
        navigator(`/edit-maid/${id}`)
    }


    return(
        <div className="container">
            <div className="card " style={{marginTop:20}}>
                <div className="card-header" style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <h2>Create Maid Account</h2>
                    <button className="btn btn-primary" style={{marginRight:20}} onClick={handleCreateMaid}>Create New Maid Account</button>
                </div>
                <div className="card-body">
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Skills</th>
                                <th>pincode</th>
                                <th>charges</th>
                                <th>experience</th>
                                <th>Action</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maids.map(maid=>
                                <tr key={maid.id}>
                                    <td>{maid.id}</td>
                                    <td>{maid.name}</td>
                                    <td>{maid.phone}</td>
                                    <td>{maid.skills}</td>
                                    <td>{maid.pincode}</td>
                                    <td>{maid.charges}</td>
                                    <td>{maid.experience}</td>
                                    <td>
                                        <button className="btn btn-info" style={{marginRight:10}} onClick={()=>updateMaid(maid.id)}>Edit</button>
                                        <button className="btn btn-danger" onClick={()=>removeMaid(maid.id)}>Delete</button>
                                    </td>
                                    <td>
                                        <button className="btn btn-success" style={{marginRight:10}}>Approve</button>
                                        <button className="btn btn-danger">Reject</button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                            
                    </table>
                </div>
            </div>
        </div>
    )
}

export default MaidAccounts