import './Footer.css';
import '../../index.css';

function Footer (){
    return (
        <>
        <div className='footer'>
            <div className="footer-block">
                <div className="logo-footer">
                    <h2 className="logo-footer">LABEL STORE</h2>
                    <p className="info-footer">онлайн‑пространство для тех, кто ценит стиль, комфорт и качество. Мы собрали коллекции одежды от проверенных брендов, чтобы каждый мог легко найти вещи для повседневной жизни, работы или особых событий.</p>
                </div>
                <div className="opening-hours-container">
                    <h4>Время работы</h4>
                    <p className="info-footer">Пн-Пт с 10:00 до 23:00</p>
                    <p className="info-footer">Сб-Вс с 10:00 до 18:00</p>
                </div>
                <div className="contacts">
                    <h4>Контакты</h4>
                    <p className="info-footer">+38(063) 453-67-23</p>
                    <p className="info-footer">+38(095) 783-90-89</p>
                    <p className="info-footer">+7(499) 999-65-23</p>
                </div>
            </div>
        </div>
        </>
    )
}

export default Footer;