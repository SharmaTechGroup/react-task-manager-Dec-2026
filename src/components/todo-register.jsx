import axios from "axios"
import { useFormik } from "formik"
import { useNavigate } from "react-router-dom"


export function ToDoRegister(){

    let navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            user_id: '',
            user_name: '',
            password: '',
            email: ''
        },
        onSubmit: (user)=>{
            axios.post(`http://localhost:3000/users`, user)
            .then(()=>{
                alert('Registered Successfully..');
                navigate('login');
            })
        }
    })


    return(
        <form onSubmit={formik.handleSubmit}>
            <dl>
            <dt>User Id</dt>
            <dd><input type="text" onChange={formik.handleChange} name="user_id" /></dd>
            <dt>User Name</dt>
            <dd><input type="text" onChange={formik.handleChange} name="user_name" /></dd>
            <dt>Password</dt>
            <dd><input type="password" onChange={formik.handleChange} name="password"/></dd>
            <dt>Email</dt>
            <dd><input type="text" onChange={formik.handleChange} name="email" /></dd>
            </dl>
            <button type="submit" className='btn btn-primary'>Register</button>
        </form>
    )
}