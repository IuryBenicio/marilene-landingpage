import styled from "styled-components";

export const SectionCOntainer = styled.section`
    max-width: 100dvw;
    display: flex;
    justify-content: center;
    background-color: #78876423;
    padding: 80px 0;
    .container{
        max-width: 896px;
        display: flex;
        flex-direction: column;
        align-items: center;

        .row{
            display: flex;
            justify-content: center;
            width: 100%;
            margin-bottom: 16px;
            &.image{
                /* padding: 16px 0; */
                align-items: center;
            }
        }
        span{
            font-family: "Manrope";
            font-size: 22px;
            line-height: 20px;
            letter-spacing: 1.4;
            color: #81C91D;
        }
        h3{
            font-family: "Playfair Display";
            font-style: normal;
            font-weight: 700;
            font-size: 36px;
            line-height: 40px;
            color: #788764;
        }
        img{
            max-width: 168px;
            max-height: 168px;
            margin-right: 40px;
        }
        p{
           font-family : "Manrope";
           font-style: normal;
           text-align: center;
           color: rgba(0,0,0,0.6);
           font-weight: 400;
           font-size: 18px;
           line-height: 29.3px;
        }
    }
`;