
import BanderaItaliana from '../assets/img/bandera-italiana.jpg';
import HablemosDeTuCaso from '../assets/img/hablemos-de-tu-caso.jpg';
import ProblemaPrincipal from '../assets/img/problema-principal.jpg';
import AccordionItem from '../assets/components/AccordionItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import ImageSlider from '../assets/components/ImageSlider';
import SlideTasaConsular from '../assets/img/slider-ciudadania/ciudadania-tasa-consular.jpg';
import SlideInscribeHijos from '../assets/img/slider-ciudadania/ciudadania-inscribe-hijos.jpg';
import SlideHijosMenores from '../assets/img/slider-ciudadania/ciudadania-hijos-menores.jpg';
import SlideUltimoPlazo from '../assets/img/slider-ciudadania/ciudadania-ultimo-plazo.jpg';
import SlideContactanos from '../assets/img/slider-ciudadania/ciudadania-contactanos.jpg';

import CiudadaniaItalianaTusHijos from '../assets/img/ciudadania-italiana-tus-hijos.png';
import CiudadaniaItalianaIusSanguilis from '../assets/img/ciudadania-italiana-ius-sanguilis.png';
import CompraInmuebleItalia from '../assets/img/compra-inmueble-italia.png';
import CiudadaniaItalianaMatrimonio from '../assets/img/ciudadania-italiana-matrimonio.png';
import BecasEstudiosItalia from '../assets/img/becas-estudios-italia.png';

const sliderImages = [
    { src: SlideTasaConsular, alt: 'Ciudadanía italiana: se eliminó la tasa consular de 250 euros' },
    { src: SlideInscribeHijos, alt: 'Ciudadanía italiana: actualiza tus datos e inscribe a tus hijos' },
    { src: SlideHijosMenores, alt: 'Ciudadanía italiana: ¿tus hijos menores ya son ciudadanos?' },
    { src: SlideUltimoPlazo, alt: 'Ciudadanía italiana: último plazo 2029' },
    { src: SlideContactanos, alt: '¿No sabes cómo hacerlo? Contáctanos y te ayudamos' },
];

function AdvisoryInItalyPage() {
    return (
        <main role="main" className="single-page">
            <div className="container">
                <section className="header">
                    <nav aria-label="Ruta de navegación">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><a href="/">Inicio</a></li>
                            <li className="breadcrumb-item"><a href="/areas-de-practica">Áreas de práctica</a></li>
                            <li className="breadcrumb-item active" aria-current="page">Ciudadanía italiana</li>
                        </ol>
                    </nav>
                    <h1>Ciudadanía italiana por descendencia: abogados en Santiago</h1>
                    <h2 style={{ fontSize: '2rem' }}>ASESORÍA LEGAL EN ITALIA</h2>
                </section>
            </div>
            <section className="kpi-section">
                <div className="container">
                    <h2 style={{ textAlign: 'center', color: '#fff', margin: '0 0 2rem' }}>¿Por qué escogernos?</h2>

                    <div className="row">
                        <div className="col-12 col-md-3">
                            <div className="card card-kpi">
                                <h5 className="card-title">21 años de Experiencia</h5>
                                <p>Desde el año 2005, somos especialistas tanto en Chile e Italia</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-3">
                            <div className="card card-kpi">
                                <h5 className="card-title">Oficina en Las Condes</h5>
                                <p>Contamos con Oficina Sector Oriente. Badajoz N°130 Oficina N°703, Piso 7</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-3">
                            <div className="card card-kpi">
                                <h5 className="card-title">Asociados en Italia</h5>
                                <p>Contamos con Asociados en Italia para un servicio integral</p>
                            </div>
                        </div>
                        <div className="col-12 col-md-3">
                            <div className="card card-kpi">
                                <h5 className="card-title">Clientes Satisfechos</h5>
                                <p>Contestamos rapidamente y en forma eficiente</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="container">
                <section className="content">
                    <div className="row mb-4">
                        <div className="col-12 col-md-6">
                            <p>
                                Asesoramos a descendientes de italianos que desean solicitar la ciudadanía italiana, ya sea por la vía administrativa consular o judicial en Italia. Además, asesoramos a cónyuges de ciudadanos italianos que desean solicitar la ciudadanía italiana.
                            </p>

                            <p>
                                Asesoramos a personas y familias en materias de herencias, protección patrimonial, testamentos, <a href="/asesoria-legal-en-derecho-inmobiliario-y-urbanistico">compraventa de inmuebles</a>, becas y estudios para estudiantes o profesionales, visas y materias relacionadas con inmigración, derecho de familia, trámites legales en general (mandatos, pensiones, etc.) y litigios de diversa índole, por medio de nuestra <a href="/asuntos-legales-entre-chile-italia">red multidisciplinaria de asociados en Italia</a>.
                            </p>

                            <p>
                                Asesoramos a empresas en temas legales y comerciales, <a href="/comercio-internacional-internacionalizacion-contratos-internacionales-y-busqueda-de-inversiones">negociaciones, contratos</a>, materias fiscales y contables, controversias y litigios en general en Italia, por medio de nuestros asociados.
                            </p>

                            <p>
                                Asesoramos a chilenos radicados en Italia que necesitan orientación legal de diversa índole en Chile.
                            </p>

                            <p>
                                Asesoramos a italianos que necesitan orientación legal de diversa índole en Chile.
                            </p>

                            <p>
                                Asesoramos a inversionistas y empresarios italianos que requieren asesoría legal de diversa índole en Chile.
                            </p>
                        </div>

                        <div className="col-12 col-md-6 text-center text-md-end">
                            <img className="img-fluid" src={ BanderaItaliana } alt="Bandera de Italia" />
                        </div>
                    </div>

                    <div className="row mb-4">
                        <div className="col-12 col-md-6 mb-3 mb-md-0">
                            <img className="img-fluid" src={ ProblemaPrincipal } alt="Ciudadanía italiana: el principal problema es la falta de información, los trámites complejos y los errores en la documentación" />
                        </div>

                        <div className="col-12 col-md-6 text-start">
                            <h2>¿Tienes raíces italianas, pero no sabes por dónde empezar?</h2>

                            <p>
                                La falta de información, los documentos difíciles de encontrar y los errores pueden complicar tu camino hacia la ciudadanía italiana.
                                En Cervellino Asociados te ayudamos a investigar tus antecedentes, evaluar tu caso y avanzar con asesoría jurídica entre Chile e Italia.
                                Tu futuro puede comenzar con una buena orientación.
                            </p>

                            <p>
                                Así trabajamos contigo:
                            </p>

                            <ul>
                                <li>Analizamos tu caso.</li>
                                <li>Buscamos y recopilamos tus antecedentes.</li>
                                <li>Te acompañamos en el proceso legal.</li>
                            </ul>

                            <p>
                                Escríbenos por WhatsApp y conversemos sobre tu caso.
                            </p>

                            <p>
                                <a
                                    className="btn btn-outline-success"
                                    href="https://walink.co/ffzkdl"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                    <span>¡Hablemos!</span>
                                </a>
                            </p>
                        </div>
                    </div>

                    <div className="faqs mb-4">
                        <AccordionItem title="¿Necesitas ayuda y asesoría para tramitar tu ciudadanía italiana?">
                            Contamos con años de experiencia para ayudarte a realizar tu solicitud de ciudadanía italiana, ya sea por la vía administrativa consular o por la vía judicial en Italia.
                        </AccordionItem>

                        <AccordionItem title="¿Eres hijo o nieto de un italiano y tienes interés en obtener tu ciudadanía italiana?">
                            Podemos ayudarte y asesorarte en la recopilación de los antecedentes que necesitas en Chile e Italia para presentar tu solicitud de ciudadanía italiana.
                        </AccordionItem>

                        <AccordionItem title="¿Estás casado/a con un ciudadano/a italiano/a y deseas solicitar la ciudadanía italiana?">
                            Podemos asesorarte, evaluar tu caso y orientarte durante la tramitación de tu solicitud de ciudadanía italiana.
                        </AccordionItem>

                        <AccordionItem title="¿Debes realizar trámites legales en Italia desde Chile?">
                            Contamos con un equipo legal en Chile e Italia para ayudarte y brindarte asesoría.
                        </AccordionItem>

                        <AccordionItem title="¿Necesitas orientación para estudiar y obtener becas en Italia?">
                            Podemos ayudarte a cumplir tu sueño de obtener una beca de estudios y residir en Italia.
                        </AccordionItem>

                        <AccordionItem title="¿Deseas crear una filial de tu empresa en Chile o establecer un negocio en Italia?">
                            Estaremos encantados de asesorarte legalmente en ambos países.
                        </AccordionItem>

                        <AccordionItem title="¿Necesitas un mandato urgente en Chile para realizar trámites legales en Italia?">
                            Podemos coordinarlo legalmente y ayudarte a resolverlo a la brevedad.
                        </AccordionItem>

                        <AccordionItem title="¿Puedo realizar trámites legales en Italia estando en Chile?">
                            <p>
                                Sí. En muchos casos es posible gestionar trámites y asuntos legales en Italia sin que tengas que viajar.
                            </p>

                            <p>
                                En Cervellino Asociados Abogados contamos con coordinación y apoyo profesional en Chile e Italia, lo que nos permite orientar a nuestros clientes y gestionar asuntos legales que requieren actuaciones en Italia.
                            </p>

                            <p>
                                Analizamos cada caso, determinamos qué documentación se necesita y coordinamos las actuaciones correspondientes con nuestra red de profesionales asociados en Italia.
                            </p>

                            <p>
                                ¿Necesitas realizar un trámite legal en Italia desde Chile? Contáctanos para analizar tu caso.
                            </p>

                            <p>
                                Keywords: abogados Chile Italia / trámites legales en Italia / abogados en Italia desde Chile / asesoría legal Italia.
                            </p>
                        </AccordionItem>

                        <AccordionItem title="¿Puedo comprar un inmueble en Italia viviendo en Chile?">
                            <p>
                                Sí. Es posible recibir asesoría legal desde Chile durante el proceso de compra de un inmueble en Italia.
                            </p>

                            <p>
                                En Cervellino Asociados podemos asesorarte en las distintas etapas de una operación inmobiliaria en Italia, desde la revisión inicial de antecedentes y documentación hasta la coordinación con profesionales locales que intervengan en la operación.
                            </p>

                            <p>
                                Nuestro objetivo es que el comprador chileno pueda tomar decisiones informadas y reducir los riesgos jurídicos asociados a una adquisición inmobiliaria en Italia.
                            </p>

                            <p>
                                ¿Estás buscando comprar una propiedad en Italia? Podemos acompañarte durante el proceso.
                            </p>

                            <p>
                                Keywords: comprar propiedad en Italia desde Chile / comprar inmueble en Italia / abogado compra inmueble Italia / inversión inmobiliaria Italia.
                            </p>
                        </AccordionItem>

                        <AccordionItem title="¿Puedo resolver una herencia en Italia desde Chile?">
                            <p>
                                Sí. Una herencia ubicada en Italia puede requerir actuaciones y asesoría jurídica en dicho país, y podemos coordinar el proceso desde Chile.
                            </p>

                            <p>
                                En Cervellino Asociados asesoramos a clientes que necesitan gestionar herencias, sucesiones y asuntos patrimoniales en Italia, coordinando con nuestra red de abogados asociados especializados en dicho país.
                            </p>

                            <p>
                                Analizamos los antecedentes familiares y patrimoniales, identificamos las actuaciones necesarias y coordinamos con los profesionales que correspondan en Italia.
                            </p>

                            <p>
                                Si has recibido una herencia en Italia y vives en Chile, podemos orientarte sobre cómo comenzar el proceso.
                            </p>

                            <p>
                                Keywords: herencia en Italia / herencia Italia desde Chile / sucesión en Italia / abogado herencia Italia / abogados Italia Chile.
                            </p>
                        </AccordionItem>

                        <AccordionItem title="¿Pueden ayudar a una empresa chilena con una cobranza en Italia?">
                            <p>
                                Sí. Podemos coordinar la asesoría necesaria para abordar una situación de cobranza o incumplimiento contractual relacionada con una empresa o persona en Italia.
                            </p>

                            <p>
                                En Cervellino Asociados podemos analizar los antecedentes contractuales y comerciales desde Chile y coordinar, cuando corresponda, la intervención de abogados asociados en Italia.
                            </p>

                            <p>
                                Esto permite a una empresa chilena contar con asesoría y coordinación jurídica internacional sin necesidad de trasladar inicialmente a sus ejecutivos a Italia.
                            </p>

                            <p>
                                ¿Una empresa italiana mantiene una deuda con tu empresa en Chile? Analicemos el caso.
                            </p>

                            <p>
                                Keywords: cobranza internacional Chile Italia / cobrar deuda en Italia / abogado cobranza Italia / empresa italiana deuda Chile.
                            </p>
                        </AccordionItem>
                    </div>

                    <div className="text-center my-5">
                        <h2>
                            ¿Necesitas asesoría legal en Italia o Chile? Te ayudamos con trámites, compra de inmuebles, herencias, divorcios, becas, estudios y otras materias legales.
                        </h2>

                        <img
                            src={ HablemosDeTuCaso }
                            alt="Abogado de Cervellino & Asociados en su oficina: las decisiones importantes merecen respaldo jurídico. Hablemos de tu caso"
                            className="my-3"
                            style={{ width: '100%', maxWidth: '600px', height: 'auto' }}
                        />

                        <p>
                            <a
                                className="btn btn-outline-success"
                                href="https://walink.co/ffzkdl"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                <span>¡Hablemos!</span>
                            </a>
                        </p>
                    </div>

                    <div className="text-center my-5">
                        <h2>Han confiado en nosotros</h2>

                        <div className="row">
                            <div className="col-md-4">
                                <div className="card h-100">
                                    <div className="card-flag"></div>
                                    <div className="card-body">
                                        <p className="card-text">"Excelente gestion de parte de ustedes y obtuve mi Ciudadania Italiana con mi familia y estamos felices ! "</p>
                                        <p className="stars">
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                        </p>
                                        <h5 className="card-title">Gigliola Nieri</h5>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card h-100">
                                    <div className="card-flag"></div>
                                    <div className="card-body">
                                        <p className="card-text">"Agradezco la asesoria realizada en Ciudadania Italiana para mi familia, la cual permitio que actualmente mi hija ademas estudie en Italia y acceda a beneficios por ser Italiana !"</p>
                                        <p className="stars">
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                        </p>
                                        <h5 className="card-title">Alejandro Muñoz</h5>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card h-100">
                                    <div className="card-flag"></div>
                                    <div className="card-body">
                                        <p className="card-text">"Obtuve mi Ciudadania Italiana yo y mis hijos y actualmente resido, trabajo y se educan mis hijos en Europa ! Gracias !"</p>
                                        <p className="stars">
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                            <FontAwesomeIcon icon={ faStar } aria-hidden="true" />
                                        </p>
                                        <h5 className="card-title">Silvio Borie</h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="my-5">
                        <h2 className="text-center">Contactanos si:</h2>

                        <div className="row mb-5">
                            <div className="col-12 col-md-4">
                                <div className="card mb-3">
                                    <div className="row g-0">
                                        <div className="col-md-4">
                                            <img src={ BecasEstudiosItalia } className="img-fluid rounded-start" alt="Becas y Estudios en Italia" />
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <p className="card-text text-start">Quieres acceder a Becas y Estudios en Italia! Contactanos y te ayudaremoa a postular</p>
                                                <p>
                                                    <a href="https://walink.co/ffzkdl" target="_blank" rel="noopener noreferrer" className="btn btn-success rounded-pill">
                                                        <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                                        <span>Consultar por WhatsApp</span>
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-4">
                                <div className="card mb-3">
                                    <div className="row g-0">
                                        <div className="col-md-4">
                                            <img src={ CiudadaniaItalianaMatrimonio } className="img-fluid rounded-start" alt="Ciudadanía italiana por matrimonio" />
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <p className="card-text text-start">Estas casado con Italiano y quieres acceder a la Ciudadanía Italiana! Te podemos ayudar, contactanos</p>
                                                <p>
                                                    <a href="https://walink.co/ffzkdl" target="_blank" rel="noopener noreferrer" className="btn btn-success rounded-pill">
                                                        <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                                        <span>Consultar por WhatsApp</span>
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-4">
                                <div className="card mb-3">
                                    <div className="row g-0">
                                        <div className="col-md-4">
                                            <img src={ CompraInmuebleItalia } className="img-fluid rounded-start" alt="Compra de Inmueble en Italia" />
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <p className="card-text text-start">¿Quieres comprar una casa en Italia? Podemos ayudarte y asesorar.</p>
                                                <p>
                                                    <a href="https://walink.co/ffzkdl" target="_blank" rel="noopener noreferrer" className="btn btn-success rounded-pill">
                                                        <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                                        <span>Consultar por WhatsApp</span>
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row mb-5">
                            <div class="col-12 col-md-4 mx-auto">
                                <div className="card mb-3">
                                    <div className="row g-0">
                                        <div className="col-md-4">
                                            <img src={ CiudadaniaItalianaIusSanguilis } className="img-fluid rounded-start" alt="Ciudadanía italiana iure sanguinis, por descendencia" />
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <p className="card-text text-start">Quieres obtener tu Ciudadanía Italiana, encantado podemos asesorarte!</p>
                                                <p>
                                                    <a href="https://walink.co/ffzkdl" target="_blank" rel="noopener noreferrer" className="btn btn-success rounded-pill">
                                                        <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                                        <span>Consultar por WhatsApp</span>
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12 col-md-4 mx-auto">
                                <div className="card mb-3">
                                    <div className="row g-0">
                                        <div className="col-md-4">
                                            <img src={ CiudadaniaItalianaTusHijos } className="img-fluid rounded-start" alt="Ciudadanía italiana para tus hijos menores de edad" />
                                        </div>
                                        <div className="col-md-8">
                                            <div className="card-body">
                                                <p className="card-text text-start">Tienes la Ciudadanía Italiana y aun no la tramitas a tus hijos menores de edad ? Sabes que hay plazos en curso para ello!</p>
                                                <p>
                                                    <a href="https://walink.co/ffzkdl" target="_blank" rel="noopener noreferrer" className="btn btn-success rounded-pill">
                                                        <FontAwesomeIcon icon={ faWhatsapp } aria-hidden="true" />
                                                        <span>Consultar por WhatsApp</span>
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row mb-5">
                            <ImageSlider
                                images={ sliderImages }
                                interval={ 4000 }
                                label="Recordatorios sobre ciudadanía italiana"
                                link="https://www.instagram.com/cervellinoasociados_abogados"
                                linkLabel="Visita nuestro Instagram"
                            />
                        </div>
                    </div>

                    <p className="small text-muted text-start border-top pt-3">
                        Cada caso depende de su documentación y de la normativa vigente. La información de esta página es orientativa y no constituye garantía de resultado.
                    </p>
                </section>
            </div>
        </main>
    );
}

export default AdvisoryInItalyPage;
