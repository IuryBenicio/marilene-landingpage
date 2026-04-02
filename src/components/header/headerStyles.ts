import styled from "styled-components";

export const HeaderComponent = styled.header`
    max-width: 100dvw;
    display: flex;
    justify-content: center;
    box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.25);
    position: fixed;
    background-color: #ffffffd8;
    top: 0;
    width: 100%;
    z-index: 2;
    .container{
        display: flex;
        justify-content: space-around;
        align-items: center;
        width: 100%;
        padding: 24px;
        .logo{
            display: flex;
            align-items: center;
            span{
                font-family: "Playfair Display";
                margin-left: 8px;
                font-size: 24px;
                line-height: 28px;
                letter-spacing: -0.5;
                font-weight: 700;
                color: rgba(0, 0, 0, 0.6);
            }
        }
        ul{
            display: flex;
            li{
                display: flex;
                flex-direction: column;
                position: relative;
                .bar{
                    position: absolute;
                    bottom: -3px;
                    width: 0%;
                    height: 2px;
                    background-color: rgba(0, 0, 0, 0.25);
                    transition: width ease-in-out 0.2s;
                }
                &:hover{
                    .bar{
                        width: 100%;
                    }
                }
            }
            li:not(:first-child){
                margin-left: 8px;
            }
            a{ 
                color: black;
            }
        }
        .button-agendar{
            padding: 8px 16px;
            border: solid 1px rgba(0, 0, 0, 0.25);
            border-radius: 9999px;
            background-color: #81C91D;
            color: black;
            font-size: 14px;
            transition: all ease-in 0.2s;
            &:hover{
                background-color: white;
                color: #81C91D
            }
        }
    }    
`;

