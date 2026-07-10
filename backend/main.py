from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

# Define the input model based on the dataset fields
class ObesityPredictionRequest(BaseModel):
    gender: str
    age: int
    weight: float
    height: float
    family_history: str
    favc: str  # Frequent high-caloric food consumption
    fcvc: int  # Frequency of vegetable consumption
    ncp: int   # Number of main meals
    caec: str  # Consumption of food between meals
    ch2o: float # Daily water intake
    calc: str  # Consumption of alcohol
    scc: str   # Calorie consumption monitoring
    faf: int   # Physical activity frequency
    tue: int   # Time using technology
    mtrans: str # Main transportation used

@app.get("/")
def read_root():
    return {"message": "Obesity Prediction API"}

@app.post("/predict")
def predict_obesity(data: ObesityPredictionRequest):
    # Placeholder response with dummy data
    return {
        "prediction": "Normal_Weight",
        "confidence": 0.85,
        "message": "This is a placeholder response. In the future, this will contain the actual obesity prediction based on your inputs."
    }
