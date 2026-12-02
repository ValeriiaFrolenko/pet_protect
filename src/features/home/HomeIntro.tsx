import { Link } from 'react-router-dom';
import { Decoration } from '../../components/Decoration';

/** Вступний блок головної сторінки: заголовок, опис і кнопки. */
export function HomeIntro() {
    return (
        <section className="home-intro">
            <Decoration shape="flower" className="home-intro__flower" />
            <Decoration shape="spark" className="home-intro__spark" />
            <Decoration shape="heart" className="home-intro__heart" />

            <h1 className="home-intro__title">Give a homeless animal a family</h1>
            <p className="home-intro__lead">
                Browse the animals waiting for a home, send an adoption request, or sponsor an animal
                with a monthly donation.
            </p>
            <div className="home-intro__actions">
                <Link className="button button--primary" to="/animals?status=available">
                    Find a pet
                </Link>
                <Link className="button" to="/events">
                    Shelter events
                </Link>
            </div>
        </section>
    );
}
