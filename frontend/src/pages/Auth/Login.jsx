import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layouts/AuthLayout";
import Input from "../../components/inputs/Input";
import { Link } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/UserContext";
import { setAuthCookie } from "../../utils/authUtils";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Por favor ingresa un email válido");
      return;
    }
    if (!password) {
      setError("Por favor ingresa una contraseña");
      return;
    }

    setError("");

    //Login API Call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;

      if (token) {
        setAuthCookie(token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Algo salió mal. Por favor intenta más tarde.");
      }
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">¡Bienvenido de nuevo!</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Por favor ingresa tus datos para iniciar sesión.
        </p>

        <form onSubmit={handleLogin}>
          <Input
            type="text"
            placeholder="juan@ejemplo.com"
            label="Dirección de correo"
            value={email}
            onChange={({ target }) => setEmail(target.value)}
          />
          <Input
            type="password"
            placeholder="Min 8 caracteres"
            label="Contraseña"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button type="submit" className="btn-primary">
            INICIAR SESIÓN
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
              ¿No tienes una cuenta?{" "}
            <Link
              className="text-primary font-medium cursor-pointer hover:text-primary/80 hover:underline "
              to="/signUp"
            >
              Registrarse
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
