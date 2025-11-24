import React from "react";
import styled from "styled-components";

const HomePage = () => {
  return (
    <HomeWrapper>
      <h1>Welcome to Task Pro</h1>
      <p>Select a board from the sidebar</p>
    </HomeWrapper>
  );
};

const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: ${(p) => p.theme?.colors?.mainTextColor || "#161616"};
`;

export default HomePage;
