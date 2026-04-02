import styled from "styled-components";

export const ServicosContainer = styled.section`
    background-color: #F7F8F6;
    padding: 80px 0;
    .container{
        .cards{
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
        }
        h2{
            text-align: center;
            font-family: "Playfair Display";
            font-size: 36px;
            line-height: 40px;
            color: #788764;
            margin-bottom: 48px;
        }
        max-width: 1280px;
        max-height: 546px;
        margin: 0 auto;
    }
`;