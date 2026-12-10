import './styles.css';
import Collage480 from '../assets/collage_we-480.webp';
import Collage960 from '../assets/collage_we-960.webp';
import CountComponent from "../components/count.component";
import BodasComponent from "../components/bodas.component";

const Home = () => {
    return (
        <div className="home text-center">
            <div className="main-title my-3">
                <h2 className="fw-bold">Nos Casamos!</h2>
                <span>21.10.23</span>
            </div>
            <img
                src={Collage960}
                srcSet={`${Collage480} 480w, ${Collage960} 960w`}
                sizes="(max-width: 540px) 100vw, 500px"
                width={959}
                height={908}
                alt="Colagem de fotos de Yasmin e Rafael"
                className="collage-main-page"
                fetchpriority="high"
                decoding="async"
            />
            <h3 className="main-title fw-bold mt-4 since-title">Já se passaram desde que nos casamos...</h3>
            <CountComponent/>
            <BodasComponent/>
        </div>
    )
}

export default Home;
