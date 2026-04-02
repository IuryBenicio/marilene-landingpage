import { motion } from "framer-motion"
import { SectionContainer } from "./styles";
import agendarLogo from "../../assets/images/agendar-icon.svg"
import cardDoutora from "../../assets/images/card-doutora.png"

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

type HeroProps = {
  open: () => void;
}

export default function HeroCM({open}: HeroProps){
    return(
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionMotion}
      >
        <SectionContainer id="Hero">
            <div className="container">
                <div className="grid left">
                    <div className="text-left">
                        <h2 className="titulo titulo-um">Desenvolvendo</h2>
                        <h2 className="titulo titulo-dois">mentes,</h2>
                        <h2 style={{marginBottom: "24px"}} className="titulo subtitulo titulo-dois">fortalecendo famílias.</h2>
                        <span>
                            Atendimento psicopedagógico especializado para todas as
                            fases da vida. Intervenções personalizadas que favorecem o
                            aprender com significado.
                        </span>
                        <div className="buttons">   
                            <a onClick={open} className="button-agendar" href="#"><img src={agendarLogo} alt="" />Agendar Atendimento</a>
                            <a className="button-metodo" href="#">Conheça nossos métodos</a>
                        </div>
                    </div>
                </div>
                <div className="grid right">
                    <img className="doutora-card" src={cardDoutora} alt="" />
                </div>
            </div>
        </SectionContainer>
      </motion.div>
    )
}