import './Menu.css'
import { useState } from 'react';

function Menu() {

    const [openMenu, setOpenmenu] = useState(false);
    const menuItems = ['About us','Monetization','Business','occasional'];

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
                    menuItems.map((item)=>(
                        <button className='btn-item'>{item}</button>
                    ))
                }
            </div>
        }
        </div>
        

    </>)
}

export default Menu;