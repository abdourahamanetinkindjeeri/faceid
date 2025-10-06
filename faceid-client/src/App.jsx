import { useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";
import { RegisterForm } from "./components/auth/RegisterForm";
import { LoginForm } from "./components/auth/LoginForm";
import { FaceIdCapture } from "./components/auth/FaceIdCapture";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";

function App() {
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [currentView, setCurrentView] = useState("home"); // "home", "register", "login", "face-register", "face-login"
  const [userData, setUserData] = useState(null);

  // Charger modèles face-api.js
  useEffect(() => {
    const loadModels = async () => {
      try {
        console.log("Chargement des modèles...");
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
        await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
        await faceapi.nets.faceRecognitionNet.loadFromUri("/models");
        setModelsLoaded(true);
        setMessage("Modèles chargés avec succès !");
        console.log("Modèles chargés !");
      } catch (error) {
        console.error("Erreur lors du chargement des modèles:", error);
        setMessage(
          "Erreur lors du chargement des modèles. Vérifiez la console."
        );
      }
    };
    loadModels();
  }, []);

  const handleRegister = async (formData) => {
    setUserData(formData);
    setCurrentView("face-register");
  };

  const handleLogin = async (formData) => {
    try {
      setLoading(true);
      setMessage("Connexion en cours...");

      const res = await axios.post("http://localhost:4000/login", {
        email: formData.email,
        password: formData.password,
      });

      setMessage(`✅ Connexion réussie ! Bienvenue ${res.data.user.name}`);
      console.log("✅ User logged in", res.data);
    } catch (error) {
      console.error("Erreur:", error);
      if (error.response?.data?.message) {
        setMessage(`❌ Erreur: ${error.response.data.message}`);
      } else {
        setMessage("❌ Erreur lors de la connexion");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFaceCapture = async (descriptor) => {
    try {
      setLoading(true);

      if (currentView === "face-register") {
        setMessage("Enregistrement en cours...");
        const res = await axios.post("http://localhost:4000/register", {
          name: userData.name,
          email: userData.email,
          password: userData.password,
          faceDescriptor: descriptor,
        });
        setMessage(`✅ Utilisateur ${userData.name} enregistré avec succès !`);
        console.log("✅ User registered", res.data);
        setCurrentView("home");
      } else if (currentView === "face-login") {
        setMessage("Authentification faciale en cours...");
        const res = await axios.post("http://localhost:4000/login", {
          faceDescriptor: descriptor,
        });
        setMessage(`✅ Connexion réussie ! Bienvenue ${res.data.user.name}`);
        console.log("✅ User logged in", res.data);
        setCurrentView("home");
      }
    } catch (error) {
      console.error("Erreur:", error);
      if (error.response?.data?.message) {
        setMessage(`❌ Erreur: ${error.response.data.message}`);
      } else {
        setMessage("❌ Erreur lors de l'opération");
      }
    } finally {
      setLoading(false);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case "register":
        return <RegisterForm onSubmit={handleRegister} isLoading={loading} />;
      case "login":
        return <LoginForm onSubmit={handleLogin} isLoading={loading} />;
      case "face-register":
        return (
          <FaceIdCapture
            mode="register"
            onCapture={handleFaceCapture}
            isLoading={loading}
            modelsLoaded={modelsLoaded}
          />
        );
      case "face-login":
        return (
          <FaceIdCapture
            mode="login"
            onCapture={handleFaceCapture}
            isLoading={loading}
            modelsLoaded={modelsLoaded}
          />
        );
      default:
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-3xl text-center">
                Face ID Attendance
              </CardTitle>
              <CardDescription className="text-center">
                Système d'authentification par reconnaissance faciale
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <Button
                  onClick={() => setCurrentView("register")}
                  variant="default"
                  className="w-full"
                >
                  Créer un compte
                </Button>
                <Button
                  onClick={() => setCurrentView("login")}
                  variant="outline"
                  className="w-full"
                >
                  Se connecter (Email/Mot de passe)
                </Button>
                <Button
                  onClick={() => setCurrentView("face-login")}
                  variant="secondary"
                  className="w-full"
                  disabled={!modelsLoaded}
                >
                  Se connecter avec Face ID
                </Button>
              </div>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {currentView !== "home" && (
          <Button
            onClick={() => setCurrentView("home")}
            variant="ghost"
            className="mb-4"
          >
            ← Retour à l'accueil
          </Button>
        )}

        {renderView()}

        {message && (
          <Card
            className={`w-full max-w-md mx-auto ${
              message.includes("✅")
                ? "border-green-200 bg-green-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            <CardContent className="pt-6">
              <p
                className={`text-center ${
                  message.includes("✅") ? "text-green-800" : "text-red-800"
                }`}
              >
                {message}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default App;
