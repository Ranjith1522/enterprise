import './Header.css'
import Menu from './Menu';
import logo from '../assets/clogo.png'
import { useNavigate } from 'react-router-dom';

function Header() {

    const navigate = useNavigate();
    return (
        <>
            <div className="container">
                <div className="header-left">
                    <Menu />
                </div>

                <div className='header-right'>
                    <button className='btn' onClick={()=>{navigate('/home')}}> Home</button>
                    <button className='btn'> Contact</button>
                    <button className='btn'> Products</button>
                    <button className='btn'> Social</button>
                </div>
                <div className='logo'>
                    <img src={logo} alt='logo'></img>
                </div>
            </div>


        </>
    )
}


export default Header;
