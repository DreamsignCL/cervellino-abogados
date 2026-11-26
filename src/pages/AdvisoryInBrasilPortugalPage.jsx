
import { useNavigate } from 'react-router-dom';
import BrasilPortugal from '../assets/img/brasil-portugal.jpg';

function RealEstatePage() {
    const navigate = useNavigate();

    const handleVolver = () => {
        navigate(-1);
    };
    
    return (
        <main role="main" className="single-page">
            <div className="container">
                <section className="header">
                    <h1>ASESORÍA LEGAL EN BRASIL Y PORTUGAL</h1>
                </section>

                <section className="content">
                    <div className="row">
                        <div className="col-12 col-md-6">
                            <p>Asesoramos a personas y familias en materias de visas, inmigración, negocios e inversión y creación de filiales de negocios en Brasil o Portugal.</p>

                            <p>Asesoramos a Chilenos radicados en Brasil o Portugal que desean asesoría legal de diversa índole en Chile.</p>

                            <p>Asesoramos a inversionistas y empresarios de Brasil y Portugal que deseen asesoría legal en negocios o inversiones de diversa índole en Chile.</p>

                            <p>Asesoramos a empresas en crear filiales o nuevas unidades de negocios o inversiones en real estate en Brasil o Portugal.</p>

                            <p>Contamos con asociados de primer nivel en materia legal, fiscal, en real estate y de negocios en Brasil y Portugal para el logro de asesorías eficientes e integrales a nuestros clientes.</p>

                            <button className="btn btn-outline-primary" type="button" onClick={handleVolver}>Volver</button>
                        </div>
                        <div className="col-12 col-md-6 text-center text-md-end">
                            <img className="img-fluid" src={ BrasilPortugal } alt="" />
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default RealEstatePage
