import axios from "axios"
import { useFormik } from "formik"
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom"


export function ToDoLogin(props){


    const [cookies, setCookie, removeCookie] = useCookies(['username', 'userid']);

    let navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            user_id:'',
            password:''
        },
        onSubmit: (user)=>{
              
            axios.get(`http://localhost:3000/users`)
            .then(response=>{
                 let result = response.data.find(item=> item.user_id===user.user_id);
                 if(result){
                    if(result.password===user.password){
                        setCookie('username', result.user_name);
                        setCookie('userid', result.user_id);
                        navigate('/dashboard');
                    } else {
                        alert('Invalid Password');
                    }
                 } else {
                    alert('Invalid User Id');
                 }
            })

        }
    })

    return(
        <form onSubmit={formik.handleSubmit} className="p-4 bg-light" style={{width:`${props.width}`}}>
            <h3 className={`${(props.showTitle===true)?'d-block':'d-none'}`}>User Login</h3>
            <dl>
            <dt>User Id</dt>
            <dd><input type="text" name="user_id" onChange={formik.handleChange} /></dd>
            <dt>Password</dt>
            <dd><input type="password" name="password" onChange={formik.handleChange} /></dd>
            </dl>
            <button type="submit" className='btn btn-warning'>Login</button>
        </form>
    )
}