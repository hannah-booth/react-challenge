import styled from "styled-components";

export const StyledBox = styled.div`
  border: 1px solid #e9e9e9;
  border-radius: 10px;
  box-shadow: var(--shadow);
  --shadow-color: 0deg 0% 0%;
  --shadow:
    0.3px 0.5px 2.7px hsl(var(--shadow-color) / 0.14),
    0.4px 0.8px 1px -3.2px hsl(var(--shadow-color) / 0.14),
    1px 2px 2.5px -4.5px hsl(var(--shadow-color) / 0.14);
`;
