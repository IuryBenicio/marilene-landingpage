import { CardContainer } from "./styles";
import adolescentes from "../../assets/images/icons/adolescentesAdultos.svg"
import desbloqueio from "../../assets/images/icons/desbloqueioAprendizagem.svg"
import desenvolvimento from "../../assets/images/icons/desenvolvimentoCognitivo.svg"
import difuldade from "../../assets/images/icons/dificuldadeAprendizagem.svg"
import estimulo from "../../assets/images/icons/estimuloInfantil.svg"
import funcoes from "../../assets/images/icons/funcoesExecutivas.svg"
import intervencao from "../../assets/images/icons/intercaoPersonalizada.svg"
import orientacao from "../../assets/images/icons/orientacaoFamiliar.svg" 

type props = {
    text: string
    image: string
}

export default function CardAtuacaoCM(props: props){

    function returnImage(image: string){
        switch(image){
            case "dificuldade": return difuldade
            case "adolescentes": return adolescentes
            case "desbloqueio": return desbloqueio
            case "desenvolvimento": return desenvolvimento
            case "estimulo": return estimulo
            case "funcoes": return funcoes
            case "intervencao": return intervencao
            case "orientacao": return orientacao
        }
    }

    return(
        <CardContainer>
            <img src={returnImage(props.image)} alt="" />
            <p>{props.text}</p>
        </CardContainer>
    )
}