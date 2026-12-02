function About() {
    return (
        <section className="about" id="about" aria-labelledby="about-title">
            <div className="about-copy">
                <span className="eyebrow">Трохи про нас</span>
                <h2 id="about-title">Сукня для вашої особливої миті</h2>
                <p>
                    Atelier — салон оренди весільних і вечірніх суконь у Києві.
                    Ми зібрали колекцію для свят, які хочеться пам’ятати, і допомагаємо
                    підібрати образ за стилем, розміром та датою події.
                </p>
                <a className="about-link" href="#catalogue">Переглянути колекцію&nbsp; ↗</a>
            </div>
            <ul className="about-highlights">
                <li><span>01</span><div><strong>Весільні образи</strong><p>Сукні для церемонії та найважливішого дня.</p></div></li>
                <li><span>02</span><div><strong>Вечірня колекція</strong><p>Образи для святкових подій і особливих виходів.</p></div></li>
                <li><span>03</span><div><strong>Зручне планування</strong><p>Переглядайте розміри, ціни та доступні дати онлайн.</p></div></li>
            </ul>
        </section>
    );
}

export default About;
