import { motion } from "framer-motion"
import { SectionContainer } from "./styles";
import { cards } from "./mockCard";
import CardAtuacaoCM from "../../components/cardAtuacao/CardAtuacacao";

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function AtuacaoCM(){

    return(
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionMotion}
      >
        <SectionContainer id="Areas">
            <div className="container">
                <div className="title">
                    <h2>Áreas de Atuação</h2>
                    <div className="linha"></div>
                </div>
                <div className="cards">
                    {cards.map((card, index) =>(
                        <CardAtuacaoCM key={index} text={card.title} image={card.image}/>
                    ))}
                </div>
            </div>
        </SectionContainer>
      </motion.div>
    )
}