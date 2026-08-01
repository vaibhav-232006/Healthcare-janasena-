import logging
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import joblib
import pandas as pd
from exercises import EXERCISE_LIBRARY

# ---------------------------------------------------------------------------
# Logging configuration
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

app = FastAPI()

# ---------------------------------------------------------------------------
# CORS configuration
# Allow localhost during development and a configurable origin list for
# production via the CORS_ALLOWED_ORIGINS environment variable.
# ---------------------------------------------------------------------------
_cors_origins_raw = os.environ.get(
    "CORS_ALLOWED_ORIGINS",
    "http://localhost:3000,http://localhost:3001,http://localhost:3002,"
    "http://localhost:3003,http://127.0.0.1:3000,http://127.0.0.1:3001,"
    "https://janasena-beta.vercel.app,https://janasena.vercel.app",
)
_cors_origins = [o.strip() for o in _cors_origins_raw.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Load the trained model and the matching preprocessing objects from training
# ---------------------------------------------------------------------------
try:
    model = joblib.load('model.pkl')
    scaler = joblib.load('scaler.pkl')
    le_dict = joblib.load('le_dict.pkl')
    y_le = joblib.load('y_le.pkl')
    logger.info("Model and preprocessing objects loaded successfully.")
except FileNotFoundError:
    model = None
    scaler = None
    le_dict = None
    y_le = None
    logger.warning("Warning: model files not found. Using dummy model.")


# ---------------------------------------------------------------------------
# Pydantic models
# ---------------------------------------------------------------------------
class Exercise(BaseModel):
    name: str
    link: str


class PredictionResponse(BaseModel):
    prediction: str
    diet_recommendation: str
    exercises: List[Exercise]
    patient_concern: str


class ObesityPredictionRequest(BaseModel):
    gender: str
    age: float
    weight: float
    height: float
    familyHistory: str
    favc: str
    fcvc: float
    ncp: float
    caec: str
    ch2o: float
    calc: str
    scc: str
    faf: float
    tue: float
    mtrans: str
    patient_concern: str


diet_recommendations = {
    "Insufficient_Weight": "Increase caloric intake with nutrient-dense foods. Include healthy fats like avocados, nuts, and olive oil. Eat frequent small meals and consider protein shakes.",
    "Normal_Weight": "Maintain a balanced diet with a variety of fruits, vegetables, lean proteins, and whole grains. Control portion sizes and stay hydrated.",
    "Overweight_Level_I": "Reduce caloric intake by 300-500 calories per day. Focus on lean proteins, vegetables, and complex carbohydrates. Limit processed foods and sugary drinks.",
    "Overweight_Level_II": "Follow a structured calorie-controlled diet. Emphasize vegetables, lean proteins, and fiber-rich foods. Consider consulting a nutritionist for a personalized plan.",
    "Obesity_Type_I": "Adopt a low-calorie, nutrient-dense eating plan. Focus on vegetables, lean proteins, and whole grains. Eliminate sugary drinks and processed foods.",
    "Obesity_Type_II": "Follow a medically supervised low-calorie diet. Emphasize protein to preserve muscle mass and fiber to promote satiety. Avoid refined sugars and trans fats.",
    "Obesity_Type_III": "Work with healthcare professionals to develop a comprehensive weight management plan. Focus on liquid calories from nutritious sources initially, then progress to solid foods."
}


@app.get("/")
def read_root():
    return {"message": "Obesity Prediction API"}


@app.post("/predict", response_model=PredictionResponse)
def predict_obesity(data: ObesityPredictionRequest):
    # Note: No user input is written to any database, file, or log -
    # predictions run in-memory per request only.
    # (patient_concern is logged only as a truncated length summary, never the
    # full text, to avoid writing sensitive user health information.)
    logger.info(
        "Received prediction request — patient_concern length: %d, "
        "gender=%s, age=%s",
        len(data.patient_concern), data.gender, data.age,
    )
    try:
        input_data = {
            'Gender': [data.gender],
            'Age': [data.age],
            'Height': [data.height],
            'Weight': [data.weight],
            'family_history_with_overweight': [data.familyHistory],
            'FAVC': [data.favc],
            'FCVC': [data.fcvc],
            'NCP': [data.ncp],
            'CAEC': [data.caec],
            'SMOKE': ['no'],
            'CH2O': [data.ch2o],
            'SCC': [data.scc],
            'FAF': [data.faf],
            'TUE': [data.tue],
            'CALC': [data.calc],
            'MTRANS': [data.mtrans]
        }

        df = pd.DataFrame(input_data)

        if model is not None:
            categorical_columns = ['Gender', 'family_history_with_overweight', 'FAVC', 'CAEC', 'SMOKE', 'SCC', 'CALC', 'MTRANS']
            for col in categorical_columns:
                le = le_dict[col]
                df[col] = le.transform(df[col].astype(str))

            df_scaled = scaler.transform(df)

            pred_encoded = model.predict(df_scaled)[0]
            prediction = y_le.inverse_transform([pred_encoded])[0]
        else:
            prediction = "Normal_Weight"

        diet_recommendation = diet_recommendations.get(prediction, "Maintain a balanced diet with proper portion control.")
        exercises = EXERCISE_LIBRARY.get(prediction, [])

        logger.info("Prediction result: %s", prediction)

        return PredictionResponse(
            prediction=prediction,
            diet_recommendation=diet_recommendation,
            exercises=exercises,
            patient_concern=data.patient_concern,
        )
    except Exception as e:
        logger.error("Prediction failed: %s", e, exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))
