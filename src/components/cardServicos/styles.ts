import styled from "styled-components";

export const CardServicosContainer = styled.div`
    border-radius: 24px;
    max-width: 405px;
    max-height: 458px;
    background-color: white;
    transition: all ease-in-out 0.4s;
    &:hover{
        transform: scale(1.05);
    }
    img{
        max-width: 403.33px;
        max-height: 192px;
        border-radius: 24px 24px 0px 0px;    
    }
    .text{
        padding: 32px 32px 30px 32px;
        .title{
            font-family: "Playfair Display";
            font-weight: 700;
            font-size: 24px;
            line-height: 32px;
            margin-bottom: 16px;
            color: #788764;
        }
        .description{
            font-family: "Manrope";
            font-weight: 400;
            font-size: 16px;
            line-height: 26px;
            color: #475569;
        }
        .saiba-mais{
            margin-top: 16px;
            color: #81C91D;
            display: flex;
            align-items: center;
            font-family: "Manrope";
            font-weight: 400;
            transition: all ease-in-out 0.3s;
            cursor: pointer;
            &:hover{
                text-decoration: underline;
            }
            img{
                width: 15px;
                margin-left: 8px;
                /* fill: black; */
            }
        }
    }
`