import { ToDoLogin } from "./todo-login";
import { ToDoRegister } from "./todo-register";

export function ToDoHome(){
    return(
        <div className="d-flex justify-content-center">
             <div className='bg-light rounded p-4 mt-4' style={{width:'400px', height:'400px'}}>
                <ul className='nav nav-tabs'>
                   <li className='nav-item'> <a href='#login' data-bs-toggle="tab" className='nav-link active'>User Login</a> </li>
                   <li className='nav-item'> <a href='#register' data-bs-toggle="tab" className='nav-link'>New User Register</a></li>
                </ul>
                <div className='tab-content mt-3'>
                  <div className='tab-pane active' id="login">
                       <ToDoLogin />
                  </div>
                  <div className='tab-pane' id="register">
                       <ToDoRegister />
                  </div>
                </div>
            </div>
        </div>
    )
}