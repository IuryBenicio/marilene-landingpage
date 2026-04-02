import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import HeaderCM from "./components/header/header"
import ContatoModal from "./components/modal/modalService/ContatoModal"
import AboutCM from "./sections/about/about"
import AtendimentoCM from "./sections/atendimento/Atendimento"
import AtuacaoCM from "./sections/atuacao/Atuacao"
import FooterCM from "./sections/footer/Footer"
import HeroCM from "./sections/hero/Hero"
import ServicosCM from "./sections/servicos/Servicos"

function App() {
  const [modalOpen, setModalOpen] = useState(false)

  const toggleModal = () => {
    setModalOpen((prev: boolean) => !prev)
  }

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden"
      document.body.style.touchAction = "none"
    } else {
      document.body.style.overflow = "auto"
      document.body.style.touchAction = "auto"
    }

    return () => {
      document.body.style.overflow = "auto"
      document.body.style.touchAction = "auto"
    }
  }, [modalOpen])

 return(
  <>
    <HeaderCM open={toggleModal} />

      {modalOpen && (<ContatoModal close={toggleModal} />)}
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ willChange: "opacity, transform" }}
    >
      <HeroCM open={toggleModal} />
      <AboutCM />
      <AtuacaoCM />
      <ServicosCM />
      <AtendimentoCM />
    </motion.main>
    <FooterCM />
  </>
  )
}

export default App;
