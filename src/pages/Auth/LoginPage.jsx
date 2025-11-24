import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import axiosInstance from "../../api/axios";

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axiosInstance.post("/auth/login", form);
      const { token } = res.data;
      localStorage.setItem("token", token);
      // Board belirle
      const boardsRes = await axiosInstance.get("/boards");
      let targetId = boardsRes.data?.[0]?._id;
      if (!targetId) {
        // hiç board yoksa hızlıca bir tane oluştur
        const newBoardRes = await axiosInstance.post("/boards", {
          titleBoard: "My Board",
          background: null,
          icon: "default",
          filter: "default",
        });
        targetId = newBoardRes.data?._id;
      }
      if (!targetId) {
        setError("Board could not be loaded or created. Please try again.");
        return;
      }
      navigate(`/home/${targetId}`);
    } catch (err) {
      setError("Login failed. Check email/password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginWrapper>
      <Form onSubmit={handleSubmit}>
        <h1>Task Pro</h1>
        <Input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </Button>
        {error && <ErrorText>{error}</ErrorText>}
        <Hint>Register first via backend if needed, then login.</Hint>
      </Form>
    </LoginWrapper>
  );
};

const LoginWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: ${(p) => p.theme?.colors?.mainBgColor || "#f6f6f7"};
  color: ${(p) => p.theme?.colors?.mainTextColor || "#161616"};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 320px;
  padding: 24px;
  border-radius: 12px;
  background: ${(p) => p.theme?.colors?.themeWrapper || "#fff"};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid ${(p) => p.theme?.colors?.modalBorderColorLowOp || "#ccc"};
  border-radius: 8px;
  font-size: 14px;
`;

const Button = styled.button`
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: ${(p) => p.theme?.colors?.accentTextColor || "#635fc7"};
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.div`
  color: ${(p) => p.theme?.colors?.errorColor || "#d9534f"};
  font-size: 13px;
`;

const Hint = styled.div`
  font-size: 12px;
  color: ${(p) => p.theme?.colors?.secondaryTextColor || "#666"};
`;

export default LoginPage;
