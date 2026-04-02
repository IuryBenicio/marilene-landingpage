import { CardContainer } from "./styles";

import individual from "../../assets/images/cardAtendimento/individual.svg"
import espacos from "../../assets/images/cardAtendimento/espacos.svg"
import domiciliar from "../../assets/images/cardAtendimento/domiciliar.svg"
import mentorias from "../../assets/images/cardAtendimento/mentorias.svg"
import online from "../../assets/images/cardAtendimento/online.svg"
import palestras from "../../assets/images/cardAtendimento/palestras.svg"

type props = {
    image: string;
    text: string;
}

export default function CardAtendimentoCM(props: props){
    function returnImage(image: string){
        switch(image){
            case "individual": return individual
            case "espacos": return espacos
            case "domiciliar": return domiciliar
            case "mentorias": return mentorias
            case "online": return online
            case "palestras": return palestras
        }
    }
    
    return(
        <CardContainer>
            <img src={returnImage(props.image)} alt={props.text} />
            <p>{props.text}</p>
        </CardContainer>
    )
}