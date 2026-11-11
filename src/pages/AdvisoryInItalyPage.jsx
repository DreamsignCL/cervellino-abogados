
import BanderaItaliana from '../assets/img/bandera-italiana.jpg';
import HablemosDeTuCaso from '../assets/img/hablemos-de-tu-caso.jpg';
import ProblemaPrincipal from '../assets/img/problema-principal.jpg';
import { useNavigate } from 'react-router-dom';
import AccordionItem from '../assets/components/AccordionItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import ImageSlider from '../assets/components/ImageSlider';
import SlideTasaConsular from '../assets/img/slider-ciudadania/ciudadania-tasa-consular.jpg';
import SlideInscribeHijos from '../assets/img/slider-ciudadania/ciudadania-inscribe-hijos.jpg';
import SlideHijosMenores from '../assets/img/slider-ciudadania/ciudadania-hijos-menores.jpg';
import SlideUltimoPlazo from '../assets/img/slider-ciudadania/ciudadania-ultimo-plazo.jpg';
import SlideContactanos from '../assets/img/slider-ciudadania/ciudadania-contactanos.jpg';

const sliderImages = [
    { src: SlideTasaConsular, alt: 'Ciudadanía italiana: se eliminó la tasa consular de 250 euros' },
    { src: SlideInscribeHijos, alt: 'Ciudadanía italiana: actualiza tus datos e inscribe a tus hijos' },
    { src: SlideHijosMenores, alt: 'Ciudadanía italiana: ¿tus hijos menores ya son ciudadanos?' },
    { src: SlideUltimoPlazo, alt: 'Ciudadanía italiana: último plazo 2029' },
    { src: SlideContactanos, alt: '¿No sabes cómo hacerlo? Contáctanos y te ayudamos' },
];

function AdvisoryInItalyPage() {
    const navigate = useNavigate();

    const handleVolver = () => {
        navigate(-1);
    };

    return (
        <main role="main" className="single-page">
            <div className="container">
                <section className="header">
                    <h1>ASESORÍA EN CIUDADANÍA ITALIANA</h1>
                    <h2 style={{ fontSize: '2rem' }}>ASESORÍA LEGAL EN ITALIA</h2>
                </section>

                <section className="content">
                    <div className="row mb-4">
                        <div className="col-12 col-md-6">
                            <p>
                                Asesoramos a descendientes de italianos que desean solicitar la ciudadanía italiana, ya sea por la vía administrativa consular o judicial en Italia. Además, asesoramos a cónyuges de ciudadanos italianos que desean solicitar la ciudadanía italiana.
                            </p>

                            <p>
                                Asesoramos a personas y familias en materias de herencias, protección patrimonial, testamentos, compraventa de inmuebles, becas y estudios para estudiantes o profesionales, visas y materias relacionadas con inmigración, derecho de familia, trámites legales en general (mandatos, pensiones, etc.) y litigios de diversa índole, por medio de nuestra red multidisciplinaria de asociados en Italia.
                            </p>

                            <p>
                                Asesoramos a empresas en temas legales y comerciales, negociaciones, contratos, materias fiscales y contables, controversias y litigios en general en Italia, por medio de nuestros asociados.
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
                        <div className="col-12 col-md-6">
                            <img className="img-fluid" src={ ProblemaPrincipal } alt="Asesoría en ciudadanía italiana" />

                            <button className="btn btn-outline-primary mb-3" type="button" onClick={handleVolver}>
                                Volver
                            </button>
                        </div>

                        <div className="col-12 col-md-6 text-center text-md-start">
                            <h2>¿Tienes raíces italianas, pero no sabes por dónde empezar?</h2>

                            <p>
                                La falta de información, los documentos difíciles de encontrar y los errores pueden complicar tu camino hacia la ciudadanía italiana.
                                En Cervellino Asociados te ayudamos a investigar tus antecedentes, evaluar tu caso y avanzar con asesoría jurídica entre Chile e Italia.
                                ⏳ No sigas postergando tus planes. Tu futuro puede comenzar con una buena orientación.
                            </p>

                            <p>
                                📩 Escríbenos por WhatsApp y conversemos sobre tu caso.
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
                            alt="Hablemos de tu caso"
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

                    <div className="mb-5">
                        <ImageSlider
                            images={ sliderImages }
                            interval={ 4000 }
                            label="Recordatorios sobre ciudadanía italiana"
                            link="https://www.instagram.com/cervellinoasociados_abogados"
                            linkLabel="Visita nuestro Instagram"
                        />
                    </div>
                </section>
            </div>
        </main>
    );
}

export default AdvisoryInItalyPage;
