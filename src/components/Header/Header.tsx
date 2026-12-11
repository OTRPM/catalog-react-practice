import './Header.css';

function Header() {
    return (
        <div className='menu'>
            <a className='menu-item' href='#'>Главная</a>
            <a className='menu-item' href='#'>Каталог</a>
            <a className='menu-item' href='#'>О нас</a>
            <a className='menu-item' href='#'>Отзывы</a>
        </div>
    )
}

export default Header;