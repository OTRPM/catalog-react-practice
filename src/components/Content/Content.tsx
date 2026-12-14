import './Content.css';
import '../../index.css';

function Content() {
    return (
    <>
<main>
<div className="container-card">

        <div className="card">

            <div className="img">
                <img className="img-card" src="/img/400x400nocrop.png" alt="молоко"/>
            </div>
            <div className="container-info-card">
                <div className="info-about-the-item">
                    <p className="product-name">Молоко питьевое «Савушкин продукт» 1.5%, 1л</p>
                    <p className="price">1.60BYN</p>
                </div>

                <div className="add-to-cart-icon-container">
                    <a href="#" className="plus">ЗАКАЗАТЬ</a>
                </div>
            </div>

        </div>


        <div className="card">

            <div className="img">
                <img className="img-card" src="/img/400x400nocrop%20(1).png" alt="Кефир"/>
            </div>

            <div className="container-info-card">
                <div className="info-about-the-item">
                    <p className="product-name">Кефир «Славянские традиции» 3,2%, 900 г, 920г</p>
                    <p className="price">2.27BYN</p>
                </div>

                <div className="add-to-cart-icon-container">
                    <a href="#" className="plus">ЗАКАЗАТЬ</a>
                </div>
            </div>

        </div>

        <div className="card">

            <div className="img">
                <img className="img-card" src="/img/400x400nocrop.jpg" alt="сметана"/>
            </div>

            <div className="container-info-card">
                <div className="info-about-the-item">
                    <p className="product-name">Сметана "Брест-Литовск" 15% 380 г, 380г</p>
                    <p className="price">2.89BYN</p>
                </div>

                <div className="add-to-cart-icon-container">
                    <a href="#" className="plus">ЗАКАЗАТЬ</a>
                </div>
            </div>

        </div>

        <div className="card">

            <div className="img">
                <img className="img-card" src="/img/400x400nocrop%20(2).png" alt="хлеб"/>
            </div>

            <div className="container-info-card">
                <div className="info-about-the-item">
                    <p className="product-name">Хлеб тостовый светлый 500г(Элит),552г</p>
                    <p className="price">2.03BYN</p>
                </div>

                <div className="add-to-cart-icon-container">
                    <a href="#" className="plus">ЗАКАЗАТЬ</a>
                </div>
            </div>

        </div>

        <div className="card">

            <div className="img">
                <img className="img-card" src="/img/400x400nocrop%20(1).jpg" alt="сырок"/>
            </div>

            <div className="container-info-card">
                <div className="info-about-the-item">
                    <p className="product-name">Сырок творожный глазированный Топ клубника 20%, 40г</p>
                    <p className="price">0,96BYN</p>
                </div>

                <div className="add-to-cart-icon-container">
                    <a href="#" className="plus">ЗАКАЗАТЬ</a>
                </div>
            </div>

        </div>

        <div className="card">

            <div className="img">
                <img className="img-card" src="/img/400x400nocrop%20(3).png" alt="конфеты Toffifee"/>
            </div>

            <div className="container-info-card">
                <div className="info-about-the-item">
                    <p className="product-name">Конфеты «Toffifee» 125 г,152г</p>
                    <p className="price">7.99BYN</p>
                </div>

                <div className="add-to-cart-icon-container">
                    <a href="#" className="plus">ЗАКАЗАТЬ</a>
                </div>
            </div>

        </div>


</div>
</main>
    </>
    );
}

export default Content;