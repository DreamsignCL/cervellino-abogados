
import TramitesHerencia from '../assets/img/tramites-herencia.jpg';
import InterdiccionDemencias from '../assets/img/interdiccion-demencias.jpg';
import AsesoriaEspana from '../assets/img/asesoria-espana.jpg';
import AsesoriaUsa from '../assets/img/asesoria-usa.jpg';
import CiudadaniaItaliana from '../assets/img/ciudadania-italiana.jpg';
import Dubai from '../assets/img/dubai.jpg';
import LegalAdviceEldery from '../assets/img/legal-advice-eldery.jpg';
import BrasilPortugal from '../assets/img/brasil-portugal.jpg';
import DatosPersonales from '../assets/img/datos-personales.jpg';
import AsesoriaLaboral from '../assets/img/asesoria-laboral.jpg';
import AsuntosLegalesChileItalia from '../assets/img/asuntos-legales-chile-italia.png';

function LegalSolutionsPage() {
    const servicesList = [
        /*
        {
            id: 1,
            img: DerechoInternacionalPrivado,
            title: 'DERECHO INTERNACIONAL PRIVADO',
            detail: 'Asesoramos a personas y familias en materias de sucesiones o herencia en España e Italia',
            link: '/derecho-internacional-privado-negocios-y-litigio-internacional'
        },
        */
       {
            id: 1,
            img: AsesoriaLaboral,
            title: 'ASESORÍA LABORAL',
            detail: 'Asesoramos en materias de derecho laboral y legislación sobre contrataciones, asesorando a todo tipo de empleadores, del sector privado tanto nacionales como extranjeros',
            link: '/asesoria-laboral'
        },
        {
            id: 2,
            img: TramitesHerencia,
            title: 'ASESORÍA LEGAL EN HERENCIA, TESTAMENTOS Y PARTICIONES',
            detail: 'Somos expertos en asesorar legalmente en tramitaciones de posesiones efectivas, aperturas de testamentos y judicialmente particiones de herencias.',
            link: '/tramites-por-herencia-sucesiones-testamentos-y-particiones'
        },
        {
            id: 3,
            img: InterdiccionDemencias,
            title: 'INTERDICCIÓN POR DEMENCIAS',
            detail: 'Asesoramos a familias en una solución integral legal en la materia, con el objeto de brindar a la persona mayor con incapacidades',
            link: '/interdiccion-por-demencias'
        },
        
        {
            id: 4,
            img: LegalAdviceEldery,
            title: 'ASESORÍA LEGAL A PERSONAS MAYORES, FAMILIAS, EMPRESAS DE SERVICIOS, CORPORACIONES, FUNDACIONES y ORGANIZACIONES RELACIONADAS A LA TEMÁTICA',
            detail: 'Asesoramos a personas mayores en el marco de la nueva Ley Integral de Personas Mayores y de Promoción del Envejecimiento Digno, Activo y Saludable',
            link: '/asesoria-legal-a-personas-mayores-y-familias'
        },
        {
            id: 5,
            img: AsesoriaEspana,
            title: 'ASESORÍA EN ESPAÑA',
            detail: 'Asesoramos a personas y familias en materias de inmigración e inversión en real estate, franquicias, negocios en general',
            link: '/asesoria-en-espana'
        },
        {
            id: 6,
            img: AsesoriaUsa,
            title: 'ASESORÍA LEGAL EN INVERSIÓN Y NEGOCIOS A ESTADOS UNIDOS',
            detail: 'Acompañamos a personas, familias y empresas en su proceso de inversión, migración o expansión de negocios en EE.UU.',
            link: '/asesoria-en-estados-unidos'
        },
        {
            id: 7,
            img: CiudadaniaItaliana,
            title: 'RECONOCIMIENTO DE CIUDADANÍA ITALIANA',
            detail: 'Asesoramos en el análisis, investigación, búsqueda y recopilación de antecedentes (actas chilenas o italianas u otros antecedentes, etc.),',
            link: '/reconocimiento-de-ciudadania-italiana'
        },
        {
            id: 8,
            img: BrasilPortugal,
            title: 'ASESORÍA LEGAL EN BRASIL Y PORTUGAL',
            detail: 'Asesoramos a personas y familias en materias de visas, inmigración, negocios e inversión y creación de filiales de negocios en Brasil o Portugal',
            link: '/asesoria-legal-en-brasil-y-portugal'
        },
        /*    
        {
            id: 9,
            img: AsesoriaItalia,
            title: 'ASESORÍA LEGAL EN ITALIA',
            detail: 'Asesoramos a empresas y personas en temas legales y comerciales, negociaciones, contratos, temas fiscales y contables.',
            link: '/asesoria-en-italia'
        },
        */
        {
            id: 9,
            img: DatosPersonales,
            title: 'COMPLIANCE POR CUMPLIMIENTO LEY PROTECCIÓN DE DATOS PERSONALES',
            detail: 'Asesoramos a Empresas en Evaluar, Diseñar, Implementar y por ende realicen Cumplimiento en su organización empresarial respecto de la Ley de Protección de datos personales.',
            link: '/compliance-ley-proteccion-de-datos-personales'
        },
        /*
        {
            id: 11,
            img: AsuntosLegalesChileItalia,
            title: 'ASUNTOS LEGALES ENTRE CHILE E ITALIA',
            detail: 'Asesoramos a personas y familias en materias de inmigración, inversión, negocios, herencias, sucesiones y testamentos entre Chile e Italia.',
            link: '/asuntos-legales-entre-chile-italia'
        },
        */
    ];

    const servicesItems = servicesList.map(servicesItem => 
        <div className="card card-service" key={ servicesItem.id }>
            <div className="card-image" style={{ backgroundImage: `url(${servicesItem.img})` }}></div>
            <div className="card-body">
                <h2 className="card-title">{ servicesItem.title }</h2>
                <p className="card-text">{ servicesItem.detail }</p>
                <a href={ servicesItem.link } title={ servicesItem.title } rel="noopener noreferrer">SABER MÁS</a>
            </div>
        </div>
    );

    return (
        <main role="main" className="single-page">
            <div className="container">
                <section className="header">
                    <h1>SOLUCIONES LEGALES</h1>
                </section>

                <section className="content">
                    <div className="services">
                        { servicesItems }
                    </div>
                </section>
            </div>
        </main>
    );
}

export default LegalSolutionsPage
