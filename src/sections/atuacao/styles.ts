import styled from "styled-components";

export const SectionContainer = styled.section`
    background-color: #F7F8F6;
    padding: 80px 0;
    .title{
        margin-bottom: 64px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        h2{
            font-family: "Playfair Display";
            font-size: 36px;
            line-height: 40px;
            color: #788764;
            margin-bottom: 16px;
        }
        .linha{
            border: solid 1px #81C91D;
            width: 80px;
        }

    }
    .cards{
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 24px;
        max-width: 1280px;
        margin: 0 auto;
    }
`;