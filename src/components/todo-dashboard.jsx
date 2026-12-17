import axios from "axios";
import { useFormik } from "formik";
import moment from "moment/moment";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useCookies } from "react-cookie"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToShare } from "../slicers/task-slicer";
import store from "../store/store";


export function ToDoDashboard(){

    const [cookies, setCookie, removeCookie] = useCookies(['username','userid']);
    const [appointments, setAppointments] = useState([{title:null, id:null, description:null, date:null, user_id:null}]);
    const [EditAppointment, setEditAppointment] = useState({title:null, id:null, description:null, date:null, user_id:null});
    const [searchString, setSearchString] = useState(null);

    let navigate = useNavigate();
    let dispatch = useDispatch();


    const NewAppointmentForm = useFormik({
        initialValues: {
            title:'',
            description:'',
            date:'',
            user_id: cookies['userid']
        },
        onSubmit: (appointment)=>{
             axios.post(`http://localhost:3000/appointments`, appointment)
             .then(()=>{
                alert('Appointment Added Successfully..');
             })
        }
    })

    const EditAppointmentForm = useFormik({
         initialValues: {
            title: EditAppointment.title,
            description: EditAppointment.description,
            date: EditAppointment.date,
            user_id:EditAppointment.user_id,
            id: EditAppointment.id
         },
         onSubmit:(appointment)=>{
            axios.put(`http://localhost:3000/appointments/${appointment.id}`,appointment)
            .then(()=>{
                alert('Appointment Updated Successfully');
            })
         },
         enableReinitialize: true
    })

    function handleSignout(){
        removeCookie('username');
        navigate('/');
    }

    
    const LoadAppointments = useCallback(()=>{
         axios.get(`http://localhost:3000/appointments`)
        .then(response=>{
            var filteredAppointments = response.data.filter(item=>item.user_id===cookies['userid']);
            setAppointments(filteredAppointments);
        })
    },[])

   
    useEffect(()=>{
        LoadAppointments();
    },[appointments])

    function handleDeleteClick(id){
       let choice = confirm('Are you sure?\nWant to Delete?');
       if(choice===true){
             axios.delete(`http://localhost:3000/appointments/${id}`)
            .then(()=>{
                alert('Deleted Successfully');
            })
       }
    }

    function handleEditClick(appointment){
        setEditAppointment(appointment);
    }

    function handleSearch(e){   
        setSearchString(e.target.value);
    }

    const filteredAppointments = useMemo(()=>{

            if(searchString===null){
                 return appointments;
            } else {
                return appointments.filter(appointment=> appointment.title.toLowerCase().includes(searchString.toLowerCase()));
            }

    },[searchString, appointments])

    function handleShareClick(appointment){
        dispatch(addToShare(appointment));
        alert('Appointment shared successfully..');
    }

    return(
        <div className="bg-light p-2" style={{height:'500px'}}>
            <div className="d-flex justify-content-between">
                <div>
                    <span className="fs-4 fw-bold">{cookies['username']} Dashboard</span>
                    <button data-bs-toggle="modal" data-bs-target="#newAppointment" className="btn btn-primary bi bi-pencil-square mx-2"> New Appointment</button>
                    <button data-bs-toggle="offcanvas" data-bs-target="#shared" className="btn position-relative btn-warning bi bi-share mx-2">
                        <span className="badge rounded rounded-circle bg-danger position-absolute"> {store.getState().sharedAppointmentsCount} </span>
                    </button>
                    <div id="shared" className="offcanvas offcanvas-end">
                        <div className="offcanvas-header">
                            <h2>Shared Appointments</h2>
                            <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>
                        </div>
                        <div className="offcanvas-body">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Description</th>
                                        <th>Date</th>
                                        <th>By</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        store.getState().sharedAppointments.map(appointment=>
                                            <tr key={appointment.id}>
                                                <td>{appointment.title}</td>
                                                <td>{appointment.description}</td>
                                                <td>{appointment.date}</td>
                                                <td>{appointment.user_id}</td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="modal fade" id="newAppointment">
                        <div className="modal-dialog">
                            <form onSubmit={NewAppointmentForm.handleSubmit}>
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h3>New Appointment</h3>
                                </div>
                                <div className="modal-body">
                                   
                                     <dl>
                                        <dt>Title</dt>
                                        <dd><input name="title" onChange={NewAppointmentForm.handleChange} type="text" className="form-control" /></dd>
                                        <dt>Description</dt>
                                        <dd>
                                            <textarea name="description" onChange={NewAppointmentForm.handleChange} className="form-control"></textarea>
                                        </dd>
                                        <dt>Date</dt>
                                        <dd>
                                            <input name="date" onChange={NewAppointmentForm.handleChange} type="date" className="form-control" />
                                        </dd>
                                    </dl>
                                  
                                </div>
                                <div className="modal-footer">
                                    <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">Add</button>
                                    <button type="button" className="btn btn-warning" data-bs-dismiss="modal">Cancel</button>
                                </div>
                            </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="input-group">
                        <input type="text" onChange={handleSearch} placeholder="search appointments" className="form-control" />
                        <button className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <button onClick={handleSignout} className="btn btn-danger bi bi-person-fill">Signout</button>
            </div>
            <div className="mt-4">
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            (filteredAppointments.length===0)?
                            <tr><td colSpan={4}> No Records Found </td></tr>
                            :
                            filteredAppointments.map(appointment=>
                                <tr key={appointment.id}>
                                    <td>{appointment.title}</td>
                                    <td>{appointment.description}</td>
                                    <td>{moment(appointment.date).format('dddd DD, MMMM yyyy')}</td>
                                    <td>
                                        <button onClick={()=>handleEditClick(appointment)} data-bs-target="#editAppointment" data-bs-toggle="modal" className="btn btn-warning bi bi-pen-fill mx-2"></button>
                                        <div className="modal fade" id="editAppointment">
                                        <div className="modal-dialog">
                                            <form onSubmit={EditAppointmentForm.handleSubmit}>
                                            <div className="modal-content">
                                                <div className="modal-header">
                                                    <h3>Edit Appointment</h3>
                                                </div>
                                                <div className="modal-body">
                                                
                                                    <dl>
                                                        <dt>Title</dt>
                                                        <dd><input name="title" value={EditAppointmentForm.values.title} onChange={EditAppointmentForm.handleChange} type="text" className="form-control" /></dd>
                                                        <dt>Description</dt>
                                                        <dd>
                                                            <textarea value={EditAppointmentForm.values.description} name="description" onChange={EditAppointmentForm.handleChange} className="form-control"></textarea>
                                                        </dd>
                                                        <dt>Date</dt>
                                                        <dd>
                                                            <input name="date" value={EditAppointmentForm.values.date} onChange={EditAppointmentForm.handleChange} type="date" className="form-control" />
                                                        </dd>
                                                    </dl>
                                                
                                                </div>
                                                <div className="modal-footer">
                                                    <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">Add</button>
                                                    <button type="button" className="btn btn-warning" data-bs-dismiss="modal">Cancel</button>
                                                    
                                                </div>
                                            </div>
                                            </form>
                                        </div>
                                    </div>
                                        <button onClick={()=>handleDeleteClick(appointment.id)} className="btn btn-danger bi bi-trash-fill"></button>
                                        <button onClick={()=>handleShareClick(appointment)} type="button" className="btn btn-dark mx-2 bi bi-share-fill"></button>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}