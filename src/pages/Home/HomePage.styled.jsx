import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

export const Wrapper = styled.div`
  max-width: 486px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;

  @media screen and (min-width: 768px) {
    gap: 32px;
  }
`;

export const ImageWrapper = styled.div`
  width: 100%;
  max-width: 162px;

  @media screen and (min-width: 768px) {
    max-width: 162px;
  }
`;

export const Image = styled.img`
  width: 100%;
  height: auto;
  object-fit: contain;
`;

export const TextWrapper = styled.div`
  text-align: center;
`;

export const Text = styled.p`
  font-weight: 400;
  font-size: 12px;
  line-height: 1.33;
  letter-spacing: -0.02em;
  color: ${(p) => p.theme.colors.mainPageTextColor};

  @media screen and (min-width: 768px) {
    font-size: 14px;
    line-height: 1.43;
  }
`;

export const HighlightText = styled.span`
  color: ${(p) => p.theme.colors.accentTextColor};
`;
