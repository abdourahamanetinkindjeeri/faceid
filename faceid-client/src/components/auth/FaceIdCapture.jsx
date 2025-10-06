import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function FaceIdCapture({ mode, onCapture, isLoading, modelsLoaded }) {
  const videoRef = useRef();
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    if (modelsLoaded) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          videoRef.current.srcObject = stream;
          setCameraReady(true);
        })
        .catch((error) => {
          console.error("Erreur d'accès à la caméra:", error);
        });
    }
  }, [modelsLoaded]);

  const handleCapture = async () => {
    try {
      const detections = await faceapi
        .detectSingleFace(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (detections) {
        const descriptor = Array.from(detections.descriptor);
        onCapture(descriptor);
      } else {
        alert("Aucun visage détecté. Placez-vous face à la caméra.");
      }
    } catch (error) {
      console.error("Erreur lors de la capture:", error);
      alert("Erreur lors de la capture du visage");
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">
          {mode === "register"
            ? "Enregistrement facial"
            : "Authentification faciale"}
        </CardTitle>
        <CardDescription className="text-center">
          {mode === "register"
            ? "Positionnez votre visage dans le cadre pour l'enregistrement"
            : "Utilisez votre visage pour vous connecter"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center">
          <video
            ref={videoRef}
            autoPlay
            muted
            width="300"
            height="225"
            className="rounded-lg border-2 border-border"
          />
        </div>
        <Button
          onClick={handleCapture}
          disabled={!modelsLoaded || !cameraReady || isLoading}
          className="w-full"
        >
          {isLoading
            ? "Traitement..."
            : mode === "register"
            ? "Enregistrer mon visage"
            : "Me connecter avec Face ID"}
        </Button>
        {!modelsLoaded && (
          <p className="text-sm text-muted-foreground text-center">
            Chargement des modèles... Veuillez patienter.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
