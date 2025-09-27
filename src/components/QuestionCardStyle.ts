import styled from 'styled-components';

type ButtonWrapperProps = {
  $correct?: boolean;
  $userClicked?: boolean;
};

export const Wrapper = styled.div`
  max-width: 1100px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 20px auto;
`;

export const Score = styled.p`
  font-size: 1.2em;
  margin: 0;
  padding: 0;
`;

export const ButtonWrapper = styled.div<ButtonWrapperProps>`
  display: flex;
  justify-content: center;
  margin-top: 10px;
  transition: all 0.3s ease;

  :hover {
    opacity: 0.9;
  }

  button {
    cursor: pointer;
    user-select: none;
    font-size: 0.9rem;
    width: 100%;
    height: 40px;
    margin: 5px 0;
    border: 3px solid #ffffff;
    box-shadow: 1px 2px 0px rgba(0, 0, 0, 0.1);
    border-radius: 10px;
    color: #fff;
    text-shadow: 0px 1px 0px rgba(0, 0, 0, 0.25);
    transition: background 0.3s;

    background: ${({ $correct, $userClicked }) =>
      $correct
        ? 'linear-gradient(90deg, #56FFA4, #59BC86)'
        : !$correct && $userClicked
        ? 'linear-gradient(90deg, #FF5656, #C16868)'
        : 'linear-gradient(90deg, #56ccff, #6eafb4)'};
  }
`;
