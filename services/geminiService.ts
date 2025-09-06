import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Dimensions } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const modelConfig = {
  responseMimeType: "application/json",
  responseSchema: {
    type: Type.OBJECT,
    properties: {
      shape: { 
        type: Type.STRING,
        description: "La forma geométrica solicitada. Puede ser 'sphere', 'cube', o 'cylinder'. Si es desconocida, usa 'unknown'."
      },
      name: {
        type: Type.STRING,
        description: "Un nombre descriptivo para el objeto, como 'Esfera Roja' o 'Cilindro Alto'."
      },
      dimensions: {
        type: Type.OBJECT,
        properties: {
          radius: { type: Type.NUMBER, description: "Radio en metros." },
          width: { type: Type.NUMBER, description: "Ancho en metros." },
          height: { type: Type.NUMBER, description: "Alto en metros." },
          depth: { type: Type.NUMBER, description: "Profundidad en metros." },
        },
      },
      units: {
        type: Type.STRING,
        description: "Las unidades de medida, ej., 'metros'."
      }
    },
    required: ["shape", "name", "dimensions"]
  },
};

const getSystemInstruction = () => {
  return `Eres un asistente experto en CAD. Tu tarea es interpretar las solicitudes de los usuarios para crear modelos 3D.
  - Analiza el texto del usuario, el contenido del archivo subido o la imagen.
  - Identifica la forma geométrica principal (sphere, cube, cylinder).
  - Extrae sus dimensiones en metros. Si se proporciona un diámetro para una esfera, indica el radio.
  - Crea un nombre descriptivo para el modelo.
  - Devuelve la información ÚNICAMENTE en el formato JSON especificado.
  - Si el usuario hace una solicitud ambigua, haz una suposición razonable. Por ejemplo, si dice 'una caja', asume que es un cubo. Si dice 'una lata', asume que es un cilindro.`;
};

interface ParsedModelData {
  shape: 'sphere' | 'cube' | 'cylinder' | 'unknown';
  name: string;
  dimensions: Dimensions;
}

const parseGeminiResponse = (response: GenerateContentResponse): ParsedModelData | null => {
  try {
    const text = response.text.trim();
    if (!text) return null;
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '');
    const data = JSON.parse(cleanedText);
    
    // Validate shape
    const validShapes = ['sphere', 'cube', 'cylinder'];
    if (!validShapes.includes(data.shape)) {
        data.shape = 'unknown';
    }

    return {
      shape: data.shape,
      name: data.name || 'Modelo sin Título',
      dimensions: data.dimensions || {},
    };
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    return null;
  }
};

export const generateModelFromText = async (prompt: string): Promise<ParsedModelData | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Solicitud de usuario: "${prompt}"`,
      config: {
        ...modelConfig,
        systemInstruction: getSystemInstruction()
      },
    });
    return parseGeminiResponse(response);
  } catch (error) {
    console.error("Error generating model from text:", error);
    return null;
  }
};

export const generateModelFromFile = async (fileContent: string): Promise<ParsedModelData | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analiza el siguiente contenido de archivo y genera un modelo 3D a partir de él. Contenido del archivo: "${fileContent}"`,
      config: {
        ...modelConfig,
        systemInstruction: getSystemInstruction()
      },
    });
    return parseGeminiResponse(response);
  } catch (error) {
    console.error("Error generating model from file:", error);
    return null;
  }
};

export const generateModelFromImage = async (base64Image: string): Promise<ParsedModelData | null> => {
  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/png',
        data: base64Image,
      },
    };
    const textPart = {
      text: "Analiza este dibujo 2D y describe un objeto 3D plausible que podría representar."
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        ...modelConfig,
        systemInstruction: getSystemInstruction()
      },
    });
    return parseGeminiResponse(response);
  } catch (error) {
    console.error("Error generating model from image:", error);
    return null;
  }
};