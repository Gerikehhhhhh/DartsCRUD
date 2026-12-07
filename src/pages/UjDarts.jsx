import {useNavigate, Link} from 'react-router-dom'
import {useState} from 'react'
import axios from 'axios'

export const UjDarts = () => {
    const navigate = useNavigate();
    const [showModel, setShowModel] = useState(false);

    return (
        <>
        <div className="p-5 content bg-ivory text-center">
            <form onSubmit={kuldesKezelo}>
                <div className='form-group row bp-3'>
                    <label className='col-sm-3 col-form-label'>Név:</label>
                    <div className="col-sm-9">
                        <input type="text" name="" className='form-control'/>
                    </div>
                </div>
                <div className='form-group row bp-3'>
                    <label className='col-sm-3 col-form-label'></label>
                    <div className="col-sm-9">
                        <input type="" name="" className='form-control'/>
                    </div>
                </div>
                <div className='form-group row bp-3'>
                    <label className='col-sm-3 col-form-label'></label>
                    <div className="col-sm-9">
                        <input type="" name="" className='form-control'/>
                    </div>
                </div>
                <div className='form-group row bp-3'>
                    <label className='col-sm-3 col-form-label'></label>
                    <div className="col-sm-9">
                        <input type="" name="" className='form-control'/>
                    </div>
                </div>
                <button type="submit" className="btn btn-success">
                    <i className="bi bi-send">&nbsp;&nbsp;Küldés</i>
                </button>
            </form>
        </div>
        </>
    );
}