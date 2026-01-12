import React, { useState } from 'react'
import LoginNavbar from '../../Components/LoginNavbar'
import { useNavigate } from 'react-router-dom';
import { loginServices } from '../../../services/AuthServices';

function Login() {
    const [idCardNumber, setIDCardNumber] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = await loginServices({
                id_card_number: idCardNumber,
                password: password
            })

            alert('Login successful!');

            console.log(data);

            localStorage.setItem('token', data.data.token);
            localStorage.setItem('regional', JSON.stringify(data.data.regional));
            localStorage.setItem('name', JSON.stringify(data.data.name));
            navigate('/dashboard')
        } catch (error) {
            console.error('Login failed:', error);
            alert('Login failed. Please check your credentials and try again.');
        } finally {
            setLoading(false);
        }

    }



    return (

        <div>
            <LoginNavbar />

            <main>
                {/* S: Header */}







                <header className="jumbotron">
                    <div className="container text-center">
                        <h1 className="display-4">Vaccination Platform</h1>
                    </div>
                </header>
                {/* E: Header */}
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <form className="card card-default">
                                <div className="card-header">
                                    <h4 className="mb-0">Login</h4>
                                </div>
                                <div className="card-body">
                                    <div className="form-group row align-items-center">
                                        <div className="col-4 text-right">ID Card Number</div>
                                        <div className="col-8">
                                            <input type="text" className="form-control" value={idCardNumber} onChange={(e) => setIDCardNumber(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="form-group row align-items-center">
                                        <div className="col-4 text-right">Password</div>
                                        <div className="col-8">
                                            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="form-group row align-items-center mt-4">
                                        <div className="col-4" />
                                        <div className="col-8">
                                            <button className="btn btn-primary" id='loginBtn' onClick={handleSubmit}>{loading ? 'Loading...' : 'Login'  }</button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Login