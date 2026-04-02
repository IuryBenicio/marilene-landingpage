import { CardServicosContainer } from "./styles";
import consultoria from "../../assets/images/cardServicos/consultoria.svg"
import mentoria from "../../assets/images/cardServicos/mentoria.svg"
import palestras from "../../assets/images/cardServicos/palestras.svg"

type props = {
    image: string,
    title: string,
    description: string
}

export default function CardServicosCM(props:props){
    function returnImage(image: string){
        switch(image){
            case "consultoria":
                return consultoria;
            case "mentoria":
                return mentoria;
            case "palestras":
                return palestras;
        }
    }
    return (
        <CardServicosContainer>
            <img src={returnImage(props.image)} alt={props.title} />
            <div className="text">
                <div className="text-div">
                    <span className="title">{props.title}</span>
                    <p className="description">{props.description}</p>
                </div>
            </div>
        </CardServicosContainer>
    )
}