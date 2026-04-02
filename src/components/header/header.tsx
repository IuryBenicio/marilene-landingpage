import { HeaderComponent } from "./headerStyles";
import logo from "../../assets/images/Logo.svg"

type props = {
    open: () => void
}

export default function HeaderCM({open}: props) {
    return(
        <HeaderComponent>
            <div className="container">
                <div className="logo">
                    <img src={logo} alt="" />
                    <span>Marilene de Jesus</span>
                </div>
                <nav>
                    <ul>
                        <li><a href="#">Sobre</a><div className="bar"/></li>
                        <li><a href="#">Áreas</a><div className="bar"/></li>
                        <li><a href="#">Serviços</a><div className="bar"/></li>
                        <li><a href="#">Modalidades</a><div className="bar"/></li>
                    </ul>
                </nav>
                <div>
                    <a onClick={open} className="button-agendar" href="#">Agendar Atendimento</a>
                </div>
            </div>
        </HeaderComponent>
    )
}