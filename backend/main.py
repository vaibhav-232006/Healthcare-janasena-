from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import joblib
import pandas as pd
from exercises import EXERCISE_LIBRARY

app = FastAPI()

# Allow the Next.js frontend (different port = different origin) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model and the matching preprocessing objects from training
import os
model_dir = os.path.join(os.path.dirname(__file__))
try:
    model = joblib.load(os.path.join(model_dir, 'model.pkl'))
    scaler = joblib.load(os.path.join(model_dir, 'scaler.pkl'))
    le_dict = joblib.load(os.path.join(model_dir, 'le_dict.pkl'))
    y_le = joblib.load(os.path.join(model_dir, 'y_le.pkl'))
except FileNotFoundError:
    model = None
    scaler = None
    le_dict = None
    y_le = None
    print("Warning: model files not found. Using dummy model.")

class ObesityPredictionRequest(BaseModel):
    Gender: str
    Age: int
    Height: float
    Weight: float
    family_history_with_overweight: str
    FAVC: str
    FCVC: int
    NCP: int
    CAEC: str
    CH2O: int
    CALC: str
    SCC: str
    FAF: int
    TUE: int
    MTRANS: str
    # New field for patient concern
    patient_concern: str = ""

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

@app.post("/predict")
def predict_obesity(data: ObesityPredictionRequest):
    # Note: No user input is written to any database, file, or log - predictions run in-memory per request only
    try:
        input_data = {
            'Gender': [data.Gender],
            'Age': [data.Age],
            'Height': [data.Height],
            'Weight': [data.Weight],
            'family_history_with_overweight': [data.family_history_with_overweight],
            'FAVC': [data.FAVC],
            'FCVC': [data.FCVC],
            'NCP': [data.NCP],
            'CAEC': [data.CAEC],
            'SMOKE': ['no'],
            'CH2O': [data.CH2O],
            'SCC': [data.SCC],
            'FAF': [data.FAF],
            'TUE': [data.TUE],
            'CALC': [data.CALC],
            'MTRANS': [data.MTRANS]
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

        return {
            "prediction": prediction,
            "diet_recommendation": diet_recommendation,
            "exercises": exercises,
            "patient_concern": data.patient_concern
        }
    except Exception as e:
        return {
            "error": "Prediction failed",
            "message": str(e)
        }
