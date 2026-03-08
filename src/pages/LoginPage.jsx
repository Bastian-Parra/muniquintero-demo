import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import ContainerSection from "../components/ContainerSection.jsx";
import { useForm } from "react-hook-form";
import "../assets/styles/login.css";
import { ErrorIcon, LoginIcon } from "../components/icons/LoginIcons.jsx";
import LogoComponent from "../components/Logo.jsx";

import TurnModal from "../components/modals/TurnModal.jsx";
import { useShiftSession } from "../hooks/useShiftSession.js";

function LoginPage() {
  const isPortfolioDemo = import.meta.env.VITE_PORTFOLIO_DEMO === "true";

  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);
  const [showTurnModal, setShowTurnModal] = useState(false);

  const { hasActiveShift } = useShiftSession();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    defaultValues: isPortfolioDemo
      ? {
          username: "demo@demo.cl",
          password: "demo123",
          role: "SUPERVISOR",
        }
      : undefined,
  });

  const {
    user,
    login,
    isAuthenticated,
    errors: loginErrors,
    setErrors,
  } = useAuth();

  // CUANDO usuario se autentica
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "CENCO") {
        // Si CENCO no tiene turno activo -> mostrar modal
        if (!hasActiveShift) {
          setShowTurnModal(true);
          return;
        }

        // Si tiene turno activo, lo dejamos entrar
        navigate("/cenco-dashboard");
      }

      if (user.role === "SUPERVISOR") {
        navigate("/supervisor-dashboard");
      }
    }
  }, [isAuthenticated, user, navigate, hasActiveShift]);

  // Manejo errores login
  useEffect(() => {
    if (loginErrors.length > 0) {
      setShowError(true);
      const timer = setTimeout(() => {
        setShowError(false);
        setErrors([]);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [loginErrors, setErrors]);

  const onSubmit = handleSubmit(async (values) => {
    login(values);
  });

  // Callback cuando inicia turno
  const handleShiftStarted = () => {
    setShowTurnModal(false);
    navigate("/cenco-dashboard");
  };

  return (
    <>
      {/* Modal de TURNOS */}
      <TurnModal
        isOpen={showTurnModal}
        user={user}
        onShiftStarted={handleShiftStarted}
      />

      <ContainerSection className="login-section">
        {loginErrors.map((error, index) => (
          <div className="error-login" key={index}>
            <ErrorIcon />
            {error}
          </div>
        ))}

        <form className="login-form" onSubmit={onSubmit}>
          {isPortfolioDemo && (
            <div className="error" style={{ marginBottom: "10px" }}>
              <span>
                Demo portafolio: usa <strong>demo@demo.cl</strong> / <strong>demo123</strong>
              </span>
            </div>
          )}

          <div id="logo-container">
            <LogoComponent />
          </div>

          <input
            type="email"
            placeholder="Correo"
            {...register("username", { required: "El correo es requerido." })}
          />

          {errors.username && (
            <p className="error">
              <ErrorIcon />
              {errors.username.message}
            </p>
          )}

          <input
            type="password"
            placeholder="Contraseña"
            {...register("password", {
              required: "La contraseña es requerida.",
            })}
          />

          {errors.password && (
            <p className="error">
              <ErrorIcon />
              {errors.password.message}
            </p>
          )}

          <div className="radio-container">
            <label>
              <input
                type="radio"
                value="CENCO"
                defaultChecked
                {...register("role")}
              />
              CEMCO
            </label>
            <label>
              <input type="radio" value="SUPERVISOR" {...register("role")} />
              SUPERVISOR
            </label>
          </div>

          <button type="submit">
            <LoginIcon /> Ingresar
          </button>
        </form>
      </ContainerSection>
    </>
  );
}

export default LoginPage;
