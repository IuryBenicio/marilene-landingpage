import styled from "styled-components";

export const ContatoModalContainer = styled.div`
    width: 100dvw;
    height: 100dvh;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    display: flex;
    justify-content: center;
    align-items: center;
    .backgroud{
        position: absolute;
        top: 0;
        left: 0;
        background-color: rgba(0,0,0,0.3);
        width: 100dvw;
        height: 100dvh;
    }
    .formulario {
        z-index: 5;
        background-color: #ffffff;
        border-radius: 12px;
        width: min(540px, 90vw);
        max-width: 560px;
        padding: 30px 32px;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.14);
        border: 1px solid rgba(57, 65, 75, 0.14);

        h3 {
            text-align: center;
            font-size: 1.45rem;
            color: #1f2a38;
            margin-bottom: 16px;
            font-weight: 600;
        }

        form {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        label {
            display: flex;
            flex-direction: column;
            gap: 8px;
            color: #2a3a4b;
            font-size: 0.95rem;
            font-weight: 500;
        }

        input,
        textarea {
            border: 1px solid #d8dbe3;
            border-radius: 8px;
            padding: 10px 12px;
            font-size: 0.95rem;
            color: #24304a;
            background: #fbfcff;
            outline: none;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        input:focus,
        textarea:focus {
            border-color: #00000025;
            box-shadow: 0 0 0 3px rgba(74, 131, 255, 0.18);
        }

        textarea {
            min-height: 120px;
            resize: vertical;
        }

        .name-input,
        .email-input,
        .tell-input {
            width: 100%;
        }

        button {
            margin-top: 8px;
            border: none;
            border-radius: 8px;
            background: linear-gradient(90deg, #81C91D, #c4eb8e);
            color: white;
            font-size: 1rem;
            font-weight: 600;
            padding: 10px 14px;
            cursor: pointer;
            transition: transform 0.15s ease, filter 0.15s ease;
        }

        button:hover {
            filter: brightness(1.05);
            transform: translateY(-1px);
        }

        button:active {
            transform: scale(0.99);
        }

        .close-btn {
            position: absolute;
            top: 12px;
            right: 12px;
            width: 30px;
            height: 30px;
            border: none;
            border-radius: 50%;
            display: grid;
            place-items: center;
            background: rgba(38, 50, 68, 0.08);
            color: #24304a;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .close-btn:hover {
            background: rgba(38, 50, 68, 0.18);
        }

        @media (max-width: 540px) {
            padding: 24px;
            button {
                width: 100%;
            }
        }
    }

`