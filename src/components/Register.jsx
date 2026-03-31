import './Register.css'

function Register() {
    return (
        <>
            <div className="register-form">
                <div className='form-card'>
                    <div className="username">
                        <label>Name</label>
                        <input type="text" placeholder="Prabhas" /><br />
                    </div>
                    <div className="age">
                        <label>Age</label>
                        <input type="number" placeholder="ex:25" /><br />
                    </div>

                    <div className='submit-btn'>
                        <button className='btn'> Submit</button>
                    </div>

                </div>

            </div>
        </>
    )
}

export default Register;