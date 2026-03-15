import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layouts/AuthLayout";
import Input from "../../components/inputs/Input";
import { Link } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/inputs/ProfilePhotoSelector";
import { UserContext } from "../../context/UserContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import uploadImage from "../../utils/uploadImage";
import { setAuthCookie } from "../../utils/authUtils";

const SignUp = () => {
  const [profilePic, setProfilePic] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";

    if (!name) {
      setError("Por favor ingresa tu nombre");
      return;
    }
    if (!validateEmail(email)) {
      setError("Por favor ingresa un email válido");
      return;
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setError("");

    //SignUp API call
    try {
      if (profilePic) {
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name,
        email,
        password,
        profileImageUrl,
      });
      const { token, user } = response.data;
      if (token) {
        setAuthCookie(token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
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
        <h3 className="text-xl font-semibold text-black">Crear una cuenta</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Únete hoy ingresando tus datos abajo.
        </p>

        <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

        <form onSubmit={handleSignUp}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="text"
              placeholder="Juan Gonzalez"
              label="Nombre Completo"
              value={name}
              onChange={({ target }) => setName(target.value)}
            />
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
            <Input
              type="password"
              placeholder="Min 8 caracteres"
              label="Confirmar Contraseña"
              value={confirmPassword}
              onChange={({ target }) => setConfirmPassword(target.value)}
            />

            {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}
          </div>
          <button type="submit" className="btn-primary">
            REGISTRARSE
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            ¿Ya tienes una cuenta?{" "}
            <Link
              className="text-primary font-medium cursor-pointer hover:text-primary/80 hover:underline "
              to="/login"
            >
              Iniciar Sesión
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
