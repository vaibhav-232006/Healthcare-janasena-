from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import joblib
import pandas as pd
from exercises import EXERCISE_LIBRARY

app = FastAPI()

# Load the trained model and the matching preprocessing objects from training
try:
    model = joblib.load('model.pkl')
    scaler = joblib.load('scaler.pkl')
    le_dict = joblib.load('le_dict.pkl')
    y_le = joblib.load('y_le.pkl')
except FileNotFoundError:
    model = None
    scaler = None
    le_dict = None
    y_le = None
    print("Warning: model files not found. Using dummy model.")

# Define the input model based on the dataset fields
class ObesityPredictionRequest(BaseModel):
    gender: str
    age: int
    weight: float
    height: float
    familyHistory: str
    favc: str
    fcvc: int
    ncp: int
    caec: str
    ch2o: int
    calc: str
    scc: str
    faf: int
    tue: int
    mtrans: str

# Diet recommendations based on obesity level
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
            # Encode categorical columns using the SAME encoders fit during training
            categorical_columns = ['Gender', 'family_history_with_overweight', 'FAVC', 'CAEC', 'SMOKE', 'SCC', 'CALC', 'MTRANS']
            for col in categorical_columns:
                le = le_dict[col]
                df[col] = le.transform(df[col].astype(str))

            # Scale using the SAME scaler fit during training
            df_scaled = scaler.transform(df)

            # Predict, then decode the numeric result back to the real label
            pred_encoded = model.predict(df_scaled)[0]
            prediction = y_le.inverse_transform([pred_encoded])[0]
        else:
            prediction = "Normal_Weight"

        diet_recommendation = diet_recommendations.get(prediction, "Maintain a balanced diet with proper portion control.")
        exercises = EXERCISE_LIBRARY.get(prediction, [])

        return {
            "obesity_level": prediction,
            "diet_recommendation": diet_recommendation,
            "exercises": exercises
        }
    except Exception as e:
        return {
            "error": "Prediction failed",
            "message": str(e)
        }
