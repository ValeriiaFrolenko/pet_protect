import { Link } from 'react-router-dom';
import { SHELTER } from '../../app/shelter';

const WAYS_TO_HELP = [
    { to: '/animals?status=available', label: 'Adopt', text: 'give an animal a permanent home' },
    { to: '/animals', label: 'Sponsor', text: 'support one animal with a monthly donation' },
    { to: '/events', label: 'Join an event', text: 'meet the animals and our team in person' },
    { to: '/contacts', label: 'Contact us', text: 'ask a question or plan a visit' },
];

/** Блок головної сторінки з інформацією про організацію та способи допомоги. */
export function AboutShelter() {
    return (
        <section className="about" aria-labelledby="about-title">
            <div>
                <h2 id="about-title">About us</h2>
                <p>
                    {SHELTER.name} is a Kyiv shelter for homeless animals. We look after dogs, cats
                    and other animals while they wait for a family, help people choose a companion
                    and review every adoption request.
                </p>
                <p>We also organise events where you can get to know the animals before deciding.</p>
            </div>
            <div>
                <h3>How you can help</h3>
                <ul className="about__list">
                    {WAYS_TO_HELP.map((way) => (
                        <li key={way.label}>
                            <Link to={way.to}>{way.label}</Link>: {way.text}.
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
