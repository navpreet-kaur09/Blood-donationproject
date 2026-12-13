import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main>


<section className="page-header about-page-header">
    <p className="about-eyebrow">A little about us</p>
    <h1>About Jeevan</h1>
    <p>Making blood donation simpler, faster, and more accessible for everyone.</p>
    <div className="about-hero-actions">
        <Link to="/find" className="about-button about-button-primary">Find blood</Link>
        <Link to="/donate" className="about-button about-button-secondary">Become a donor</Link>
    </div>
</section>

<section className="mission-section">
    <p className="about-eyebrow">Why Jeevan exists</p>
    <h2>Our mission</h2>
    <p className="mission-text">
        Every year, thousands of people lose their lives simply because blood wasn't available in time. 
        Jeevan was built to bridge this gap — connecting those who need blood with those who can give it. 
        We believe that finding a blood donor should never be a struggle, especially in emergencies. 
        Our goal is to make blood discovery fast, reliable, and accessible to every person in need.
    </p>
</section>

<section className="info-section about-info-section">
    <p className="about-eyebrow">How we help</p>
    <h2>What we do</h2>
    <p className="section-description">Three things that drive everything we build.</p>

    <div className="info-cards">

        <div className="info-card">
            <div className="icon">🤝</div>
            <h3>Connect Donors & Recipients</h3>
            <p>We match blood donors with recipients based on blood group and location, making the connection quick and direct.</p>
        </div>

        <div className="info-card">
            <div className="icon">🆘</div>
            <h3>Emergency Blood Help</h3>
            <p>In critical situations, every minute counts. Our platform helps you find available blood in the shortest time possible.</p>
        </div>

        <div className="info-card">
            <div className="icon">🏥</div>
            <h3>Blood Bank Network</h3>
            <p>We maintain a directory of verified blood banks so you always know where to go when you need help.</p>
        </div>

    </div>
</section>

<section className="myths-section about-myths-section">
    <p className="about-eyebrow">Know the facts</p>
    <h2>Blood donation: myths vs facts</h2>
    <p className="section-description">Let's clear up some common misconceptions about blood donation.</p>

    <div className="myth-cards">

        <div className="myth-card">
            <p className="myth-label">❌ Myth</p>
            <p className="myth-text">"Donating blood makes you weak."</p>
            <p className="fact-label">✅ Fact</p>
            <p className="fact-text">Some people feel tired after donating. Rest, have a snack, and follow the care advice from the donation team.</p>
        </div>

        <div className="myth-card">
            <p className="myth-label">❌ Myth</p>
            <p className="myth-text">"You can catch diseases from donating blood."</p>
            <p className="fact-label">✅ Fact</p>
            <p className="fact-text">Donation centers use sterile, single-use equipment. If you have concerns, ask the donation team about their safety procedures.</p>
        </div>

        <div className="myth-card">
            <p className="myth-label">❌ Myth</p>
            <p className="myth-text">"Donating blood is very painful."</p>
            <p className="fact-label">✅ Fact</p>
            <p className="fact-text">You may feel a brief pinch when the needle is inserted. Let the donation team know if you feel uncomfortable.</p>
        </div>

        <div className="myth-card">
            <p className="myth-label">❌ Myth</p>
            <p className="myth-text">"I can't donate because I take medication."</p>
            <p className="fact-label">✅ Fact</p>
            <p className="fact-text">Eligibility depends on the medication and your health. Check with the donation center before you donate.</p>
        </div>

    </div>
</section>

<section className="faq-section about-faq-section">
    <p className="about-eyebrow">Good to know</p>
    <h2>Frequently asked questions</h2>
    <p className="section-description">Common questions about blood donation answered.</p>

    <div className="faq-list">

        <div className="faq-item">
            <h3>Who can donate blood?</h3>
            <p>Eligibility depends on your age, health, and local guidelines. A donation center can confirm whether you are eligible.</p>
        </div>

        <div className="faq-item">
            <h3>How often can I donate blood?</h3>
            <p>Donation intervals vary by donation type and local guidelines. The donation team can advise when it is safe for you to donate again.</p>
        </div>

        <div className="faq-item">
            <h3>How long does the donation process take?</h3>
            <p>The actual blood collection takes about 10–15 minutes. Including registration and rest, the full visit takes around 30–45 minutes.</p>
        </div>

        <div className="faq-item">
            <h3>Is blood donation safe?</h3>
            <p>Donation centers follow safety procedures and use sterile, single-use equipment. Talk to the staff if you have any concerns.</p>
        </div>

        <div className="faq-item">
            <h3>What should I do before donating?</h3>
            <p>Have a healthy meal, drink plenty of water, get a good night's sleep, and avoid alcohol for at least 24 hours before donating.</p>
        </div>

    </div>
</section>

<section className="about-values">
    <p className="about-eyebrow">What guides us</p>
    <h2>People first. Always.</h2>
    <p className="about-section-intro">A thoughtful, straightforward experience can make it easier to take the next step.</p>
    <div className="about-value-cards">
        <article className="about-value-card">
            <span className="about-value-number">01</span>
            <h3>Care, at every step</h3>
            <p>Every request represents a person. We aim to make finding help feel clear and supportive.</p>
        </article>
        <article className="about-value-card">
            <span className="about-value-number">02</span>
            <h3>Simple connections</h3>
            <p>Useful information and direct paths help donors and recipients connect with less friction.</p>
        </article>
        <article className="about-value-card">
            <span className="about-value-number">03</span>
            <h3>Community-powered</h3>
            <p>Jeevan brings people and local blood resources together when support matters most.</p>
        </article>
    </div>
</section>

<section className="about-cta">
    <div>
        <p className="about-eyebrow">Every drop counts</p>
        <h2>Be there for someone.</h2>
        <p>Take a small step that could make a meaningful difference.</p>
    </div>
    <Link to="/donate" className="about-button about-button-light">Become a donor</Link>
</section>

    </main>
  );
}
