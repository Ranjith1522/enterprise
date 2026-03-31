import { useNavigate } from 'react-router-dom';
import './Menu.css'
import { useState } from 'react';

function Menu() {
    const navigate = useNavigate();
    const [openMenu, setOpenmenu] = useState(false);
    const menuItems = [
        { name: 'Register', path: '/register' },
        { name: 'Monetization', path: '/monetization' },
        { name: 'Business', path: '/business' },
        { name: 'Occasional', path: 'occasional' }
    ]

    const handleMenu = () => {
        setOpenmenu(prev => !prev);
    }

    return (<>

        <div className="menu-main">
            <button className='btn' onClick={handleMenu}>
                {openMenu ? '✕' : '☰'}
            </button>
            {openMenu &&
                <div className="openMenu">
                    {
                        menuItems.map((item) => (
                            <button className='btn-item'  onClick={()=>{navigate(item.path)}}>{item.name}</button>
                        ))
                    }
                </div>

            }
        </div>


    </>)
}

export default Menu;