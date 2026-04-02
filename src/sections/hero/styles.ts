import styled from "styled-components";

export const SectionContainer = styled.section`
    max-width: 100dvw;
    margin-top: 76px;
    .container{
        padding: 96px 0;
        max-width: 1300px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1fr 1fr;
        .grid.left{
            display: flex;
            flex-direction: column;
            justify-content: center;
            .titulo{
                font-family: "Playfair Display";
                font-size: 60px;
                line-height: 60px;
                color: #788764;
            }
            .subtitulo{
                color: #81C91D;
                font-style: italic;
            }
            span{
                font-weight: 400;
                color: #475569;
                font-size: 20px;
                line-height: 28px;
                font-family: 'Manrope';
            }
            .buttons{
                margin-top: 40px;
                a{
                    img{
                        margin-right: 8px;
                    }
                    display: flexbox;
                    align-items: center;
                    padding: 24px;
                    border-radius: 12px;
                    color: black;
                    font-size: 18px;
                    line-height: 28px;
                    margin-right: 16px;
                    
                }
                .button-agendar{
                    background-color: #81C91D;
                    transition: all ease-in-out 0.4s;
                    &:hover{
                        background-color: white;
                        /* color: ; */
                        /* border: solid 1px #81C91D; */
                    }
                }
                .button-metodo{
                    border: #78876446 solid 1px;
                    color: #788764;
                    transition: all ease-in-out 0.4s;


                    &:hover{
                        color: white;
                        background-color: #788764;
                    }
                }
            }
        }
        .grid.right{
            .doutora-card{
                max-width: 626.56px;
            }
        }
    }
`;