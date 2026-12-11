import './Header.css';
import '../../index.css';

function Header() {
    return (
        <>
            <div className="header">
                    <div className="logo">
                        <h1>LABEL STORE</h1>
                    </div>
                <div className='menu'>
                    <a className='menu-item' href='#'>Главная</a>
                    <a className='menu-item selection' href='#'>Каталог</a>
                    <a className='menu-item' href='#'>О нас</a>
                    <a className='menu-item' href='#'>Отзывы</a>
                </div>
            </div>
        </>
    )
}

export default Header;