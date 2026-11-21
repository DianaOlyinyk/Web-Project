import heroImg from '../hero.png';

function Header() {
    return (
        <header className="header">
            <section className="hero-banner" aria-label="Салон оренди суконь">
                <img src={heroImg} alt="Вечірня сукня з колекції салону" />
                <div className="hero-copy">
                    <span className="eyebrow">Atelier · Київ</span>
                    <h1>Ваш особливий вечір починається тут</h1>
                    <p>Весільні та вечірні сукні, створені для моментів, які хочеться пам’ятати.</p>
                </div>
            </section>
            <nav className="navigation" aria-label="Основне меню">
                <div className="nav-inner">
                    <a className="logo" href="#home" aria-label="Atelier — на головну">
                        <strong>Atelier</strong><span>dress rental</span>
                    </a>
                    <ul>
                        <li><a href="#home">Головна</a></li>
                        <li>
                            <a href="#catalogue" aria-haspopup="true">Колекція⌄</a>
                            <ul className="submenu">
                                <li><a href="#catalogue">Весільні сукні</a></li>
                                <li><a href="#catalogue">Вечірні сукні</a></li>
                                <li><a href="#catalogue">Новинки сезону</a></li>
                            </ul>
                        </li>
                        <li><a href="#about">Про салон</a></li>
                        <li><a href="#contacts">Контакти</a></li>
                    </ul>
                    <a className="nav-cta" href="#catalogue">Обрати сукню&nbsp; ↗</a>
                </div>
            </nav>
        </header>
    );
}

export default Header;
