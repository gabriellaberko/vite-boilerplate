import { Education } from "./components/sections/Education.jsx";
import { General } from "./components/sections/General.jsx";
import { Work } from "./components/sections/Work.jsx";
import styled from "styled-components";

export const App = () => {
  return (
    <>
      <main>
      <StyledWrapper>
        <h1>CV</h1>
        <General />
        <Education />
        <Work />
      </StyledWrapper>
      </main>
    </>
  )
}

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  height: 100vh;
`;
