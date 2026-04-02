import styled from "styled-components";

export const CardContainer = styled.div`
    padding: 32px;
    max-width: 302px;
    max-height: 142px;
    background-color: white;
    display: flex;
    flex-direction: column;
    align-items: start;
    border-radius: 16px;
    transition: transform ease-in-out 0.3s;
    &:hover{
        transform: scale(1.1);
        
    }
    img{
        width: 27.5px;
    }
    p{
        margin-top: 10px;
        font-family: "Manrope";
        font-size: 16px;
        line-height: 24px;
        color: #788764;
    }
`;