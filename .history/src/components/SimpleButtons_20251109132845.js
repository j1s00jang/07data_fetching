import styled, { css } from "styled-components";

export const Button = styled.button`
    display: inline-block;
    padding: 0.5em 1.5em;
    text-transform: uppercase;
    font: inherit;
    width: 10.5rem;
    height: 2rem;
    border: none;
    appearance: none;
    cursor: pointer;

    ${(props) =>
        props.edit &&
        css`
            background: #87ceeb;
            color: #ffffff;
        `}

    ${(props) =>
        props.delete &&
        css`
            background: #b2395b;
            color: #ffffff;
        `}

    ${(props) =>
        props.quit &&
        css`
            background: #b50000;
            color: #ffffff;
        `}

    ${(props) =>
        props.submit &&
        css`
            background: rgb(10, 109, 32);
            color: #ffffff;
        `}

    ${(props) =>
        props.back &&
        css`
            background: #3a4660;
            color: #ffffff;
        `}

  ${(props) =>
        props.disabled &&
        css`
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
        `}
`;
