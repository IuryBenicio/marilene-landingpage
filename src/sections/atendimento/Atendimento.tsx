import { motion } from "framer-motion"
import { AtendimentoContainer } from "./styles";
import { AtendimentoMock } from "./AtendimentoMock";
import CardAtendimentoCM from "../../components/cardAtendimento/CardAtendimento";

const sectionMotion = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function AtendimentoCM(){
    return(
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionMotion}
      >
        <AtendimentoContainer>
            <div className="container">
                <div className="left">
                    <h2 className="title">Flexibilidade <br /> <h2 className="parte-dois">no Atendimento</h2></h2>
                    <p className="text">
                        Entendemos que cada realidade é única. Por isso, oferecemos
                        diversas modalidades para garantir que o suporte chegue onde é
                        necessário.
                    </p>
                </div>
                <div className="right">
                    {AtendimentoMock.map((item, index) =>(
                        <CardAtendimentoCM image={item.image} text={item.title} key={index} />
                    ))}                 
                </div>
            </div>
        </AtendimentoContainer>
      </motion.div>
    )
}