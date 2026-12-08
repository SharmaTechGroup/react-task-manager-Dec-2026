import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom";


export function ToDoDashboard(){

    const [cookies, setCookie, removeCookie] = useCookies(['username']);
    let navigate = useNavigate();

    function handleSignout(){
        removeCookie('username');
        navigate('/');
    }

    return(
        <div className="bg-light p-2" style={{height:'500px'}}>
            <div className="d-flex justify-content-between">
                <span className="fs-4 fw-bold">{cookies['username']} Dashboard</span>
                <button onClick={handleSignout} className="btn btn-danger bi bi-person-fill">Signout</button>
            </div>
        </div>
    )
}