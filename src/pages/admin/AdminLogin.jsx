import { useNavigate } from "react-router-dom";

const AdminLogin = ()=>{
    const navigator = useNavigate();
    function Adlogin(e){
        e.preventDefault();
        navigator('/dashboard')
    }
    return(
        <div className="container">
            <div className="row">
                <div className="card col-md-6 offset-md-3 offset-md-3">
                    <div className="card-header">
                        <h2>Admin Login Page</h2>
                    </div>
                    <div className="card-body">
                        <form>
                            <div className="form-group mb-3">
                                <label className="form-label">Email:</label>
                                <input 
                                    type="text" 
                                    className="form-control"
                                    placeholder="Enter email"
                                />
                            </div>
                            <div className="form-group mb-3">
                                <label className="form-label">Password:</label>
                                <input 
                                    type="password" 
                                    className="form-control"
                                    placeholder="Enter password"
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" onClick={Adlogin}>Login</button>
                        </form>
                    </div>
                </div>
            </div>
            
        </div>
    )
}
export default AdminLogin