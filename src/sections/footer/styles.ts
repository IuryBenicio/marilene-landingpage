import styled from "styled-components";

export const FooterContainer = styled.footer`
    max-width: 100dvw;
    max-height: 417px;
    background-color: #1A2111;
    padding: 80px 80px 40px 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
    .footer-text{
        text-align: center;
        font-family: "Manrope";
        font-size: 14px;
        line-height: 20px;
        color: #64748b93;
        margin-top: 10px;
    }
    .container{
        display: flex;
        max-width: 1280px;
        border-bottom: solid #ffffff1c 1px;
        padding-bottom: 20px;
        width: 100%;
    }
    .first-part{
        width: 50%;
        .title{
            display: flex;
            margin-bottom: 22px;
            align-items: center;;
            img{
                margin-right: 8px;
                width: 30px;
            }
            span{
                font-family: "Playfair Display";
                font-weight: 700;
                letter-spacing: -0.6px;
                line-height: 32px;
                font-size: 24px;
                color: white;
            }
        }
        .text{
            p{
                font-family: "Manrope";
                font-size: 16px;
                line-height: 28px;
                font-weight: 200;
                color: #94a3b8c2;
            }
            max-width: 338px;
        }
    }
    .second-part{
        width: 50%;
        span{
            font-family: "Manrope";
            font-size: 14px;
            line-height: 20px;
            letter-spacing: 1.4px;
            color: #81C91D;
            font-weight: 700;
        }
        ul{
            margin-top: 22px;
            li{
                margin-bottom: 14px;
                font-family: "Manrope";
                font-size: 16px;
                color: #94a3b8c2;
                line-height: 24px;
                font-weight: 200;
                img{
                    margin-right: 12px;
                    width: 10px;
                }
            }
        }
    }
    
`;