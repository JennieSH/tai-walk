import styled from "@emotion/styled";

export const StyledNoticeDialog = styled.dialog`
  width: calc(100% - 2rem);
  max-width: 400px;
  padding: 0;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  color: ${({ theme }) => theme.color["gary-400"]};

  &::backdrop {
    background-color: rgba(0, 0, 0, 0.5);
  }

  .notice-content {
    padding: 24px;
  }

  h2 {
    margin: 0 0 12px;
    font-size: ${({ theme }) => theme.fontSize.xl};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
  }

  p {
    margin: 0 0 24px;
    color: ${({ theme }) => theme.color["gary-300"]};
    line-height: 1.7;
  }

  button {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: ${({ theme }) => theme.borderRadius.default};
    background-color: ${({ theme }) => theme.color.secondary};
    color: ${({ theme }) => theme.color.white};
    font-size: ${({ theme }) => theme.fontSize.base};
    font-weight: ${({ theme }) => theme.fontWeight.bold};
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.color["gary-400"]};
      outline-offset: 2px;
    }
  }
`;
