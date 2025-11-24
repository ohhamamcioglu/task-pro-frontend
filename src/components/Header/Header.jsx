import styled from "styled-components";
import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export const Header = () => {
  const { currentTheme, setTheme } = useContext(ThemeContext);

  return (
    <HeaderWrapper>
      <HeaderContent>Header</HeaderContent>
      <ThemeSelector>
        <ThemeButton
          $active={currentTheme === "light"}
          onClick={() => setTheme("light")}
        >
          Light
        </ThemeButton>
        <ThemeButton
          $active={currentTheme === "violet"}
          onClick={() => setTheme("violet")}
        >
          Violet
        </ThemeButton>
        <ThemeButton 
          $active={currentTheme === "dark"} 
          onClick={() => setTheme("dark")}
        >
          Dark
        </ThemeButton>
      </ThemeSelector>
    </HeaderWrapper>
  );
};

const HeaderWrapper = styled.header`
  width: 100%;
  height: 60px;
  background-color: ${(p) => p.theme.colors.headerBgColor || p.theme.colors.themeWrapper};
  border-bottom: 1px solid ${(p) => p.theme.colors.modalBorderColorLowOp};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  flex-shrink: 0;
`;

const HeaderContent = styled.div`
  font-size: 18px;
  font-weight: 500;
  color: ${(p) => p.theme.colors.themeMainTextColor};
`;

const ThemeSelector = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const ThemeButton = styled.button`
  padding: 8px 16px;
  border: 1px solid ${(p) => p.theme.colors.modalBorderColorLowOp};
  border-radius: 8px;
  background-color: ${(p) =>
    p.$active ? p.theme.colors.primaryColor : "transparent"};
  color: ${(p) => (p.$active ? p.theme.colors.whiteColor : p.theme.colors.themeMainTextColor)};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(p) => p.theme.colors.primaryColor};
    color: ${(p) => p.theme.colors.whiteColor};
  }
`;

export default Header;
