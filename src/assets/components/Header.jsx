import { useEffect, useState } from 'react';

const slides = [
    {
        image: '/images/wedding-front.jpg',
        alt: 'Весільна сукня з колекції Atelier',
        eyebrow: 'Весільна колекція · Київ',
        description: 'Образи для митей, які залишаються з вами назавжди.',
    },
    {
        image: '/images/red-front.jpg',
        alt: 'Червона вечірня сукня з колекції Atelier',
        eyebrow: 'Вечірня колекція · Київ',
        description: 'Знайдіть сукню, в якій саме ви будете в центрі уваги.',
    },
    {
        image: '/images/silver-front.avif',
        alt: 'Світла сукня з колекції Atelier',
        eyebrow: 'Atelier · Київ',
        description: 'Весільні та вечірні сукні для ваших особливих подій.',
    },
];

function Header({ onCategorySelect = () => {} }) {
    const [activeSlide, setActiveSlide] = useState(0);
    const slide = slides[activeSlide];

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const timer = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length);
        }, 5500);

        return () => window.clearInterval(timer);
    }, [activeSlide]);

    function showPreviousSlide() {
        setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
    }

    function showNextSlide() {
        setActiveSlide((current) => (current + 1) % slides.length);
    }

    return (
        <header className="header">
            <section className="hero-banner" aria-roledescription="карусель" aria-label="Колекція суконь">
                <div className="hero-slide" key={slide.image}>
                    <img src={slide.image} alt={slide.alt} />
                </div>
                <div className="hero-copy" aria-live="polite">
                    <span className="eyebrow">{slide.eyebrow}</span>
                    <h1>Ваш особливий вечір починається тут</h1>
                    <p>{slide.description}</p>
                </div>
                <button className="hero-control hero-control-previous" type="button" onClick={showPreviousSlide} aria-label="Попередній слайд">‹</button>
                <button className="hero-control hero-control-next" type="button" onClick={showNextSlide} aria-label="Наступний слайд">›</button>
                <div className="hero-pagination" aria-label="Вибір слайда">
                    {slides.map((item, index) => (
                        <button
                            key={item.image}
                            type="button"
                            className={index === activeSlide ? 'is-active' : ''}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Слайд ${index + 1}`}
                            aria-current={index === activeSlide ? 'true' : undefined}
                        />
                    ))}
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
                            <a href="#catalogue" aria-haspopup="true" onClick={() => onCategorySelect('all')}>Колекція⌄</a>
                            <ul className="submenu">
                                <li><a href="#catalogue" onClick={() => onCategorySelect('wedding')}>Весільні сукні</a></li>
                                <li><a href="#catalogue" onClick={() => onCategorySelect('evening')}>Вечірні сукні</a></li>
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
