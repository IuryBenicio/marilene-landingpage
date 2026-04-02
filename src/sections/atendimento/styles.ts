import styled from "styled-components";

export const AtendimentoContainer = styled.section`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 80px 0;
    background-color: #F7F8F6;
    .container{
        padding: 80px;
        width: 1280px;
        max-height: 510px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48;
        background-color: #788764;
        border-radius: 48px;
        .left{
            display: flex;
            flex-direction: column;
            justify-content: center;
            max-width: 538px;
            .title{
                font-family: "Playfair Display";
                font-weight: 700;
                font-size: 36px;
                line-height: 40px;
                color: white;
                .parte-dois{
                    color: #81C91D;
                    margin-bottom: 24px;
                    font-family: "Playfair Display";
                    font-weight: 700;
                    font-size: 36px;
                    line-height: 40px;
                }
            }
            .text{
                font-family: "Manrope";
                font-weight: 200;
                line-height: 28px;
                font-size: 18px;
                line-height:"Manrope";
                color: white;
            }
        }
        .right{
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            max-width: 350px;
        }
    }
`;