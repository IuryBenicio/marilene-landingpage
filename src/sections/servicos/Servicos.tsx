import { motion } from "framer-motion"
import { ServicosContainer } from "./styles";
import { servicosCards } from "./ServicosMock";
import CardServicosCM from "../../components/cardServicos/cardServicos";

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function ServicosCM(){
    return(
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionMotion}
      >
        <ServicosContainer id="Servicos">
            <div className="container">
                <h2>Nossos Serviços</h2>
                <div className="cards">
                    {servicosCards.map((servico, index) => (
                        <CardServicosCM key={index} title={servico.title} image={servico.image} description={servico.text} />
                    ))}
                </div>
            </div>
        </ServicosContainer>
      </motion.div>
    )
}