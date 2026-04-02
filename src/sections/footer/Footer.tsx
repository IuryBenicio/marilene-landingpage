import { motion } from "framer-motion"
import { FooterContainer } from "./styles";
import email from "../../assets/images/footer/email.svg"
import phone from "../../assets/images/footer/numero.svg"
import local from "../../assets/images/footer/local.svg"
import instagram from "../../assets/images/icons/instagram-svgrepo-com.svg"
import logoFooter from "../../assets/images/footer/LogoFooter.svg"

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function FooterCM(){
    return(
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionMotion}
      >
        <FooterContainer>
            <div className="container">
                <div className="first-part">
                    <div className="title">
                        <img src={logoFooter} alt="" />
                        <span>Marilene de Jesus</span>
                    </div>
                    <div className="text">
                        <p>
                            "O aprender é um processo contínuo que
                            floresce com o estímulo correto e o olhar
                            humanizado."
                        </p>
                    </div>
                </div>
                <div className="second-part">
                    <span>CONTATO</span>
                    <div className="contatos">
                        <ul>
                            <li><img src={instagram} alt="" />@psicopedagogamari.sineiro</li>
                            <li><img src={email} alt="" />psicopedagogamarilenedejesus@gmail.com</li>
                            <li><img src={phone} alt="" />(98) 99970-8966</li>
                            <li><img src={local} alt="" />São Luis, MA</li>
                        </ul>
                    </div>
                </div>
            </div>
            <p className="footer-text">© 2026 Marilene de Jesus - Psicopedagogia & Neuropsicopedagogia. Todos os direitos reservados.</p>
        </FooterContainer>
      </motion.div>
    )
}