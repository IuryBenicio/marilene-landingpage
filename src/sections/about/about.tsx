import { motion } from "framer-motion"
import { SectionCOntainer } from "./styles";
// import perfilImage from "../../assets/images/perfilImage.png"

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function AboutCM(){
    return(
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionMotion}
      >
        <SectionCOntainer id="Sobre">
            <div className="container">
                <div className="row">
                    <span>Especialista</span>
                </div>
                <div className="row">
                    <h3>Quem é Marilene de Jesus?</h3>
                </div>
                <div className="row image">
                    {/* <img src={perfilImage} alt="Marilene de Jesus" /> */}
                    <div className="text">
                        <p>
                            O trabalho psicopedagógico desenvolvido por Marilene de Jesus é voltado para o
                            desenvolvimento da aprendizagem, das funções cognitivas e das habilidades
                            socioemocionais.
                        </p>
                        <p>
                            Com atuação presencial, domiciliar, institucional e online, o atendimento integra
                            estratégias da Psicopedagogia, Neuropsicopedagogia e Educação Especial,
                            focando sempre na individualidade de cada aprendente.
                        </p>
                    </div>
                </div>
            </div>
        </SectionCOntainer>
      </motion.div>
    )
}