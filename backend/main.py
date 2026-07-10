from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import joblib
import pandas as pd

app = FastAPI()

# Load the trained model
try:
    model = joblib.load('backend/model.pkl')
except FileNotFoundError:
    model = None
    print("Warning: model.pkl not found. Using dummy model.")

# Define the input model based on the dataset fields
class ObesityPredictionRequest(BaseModel):
    gender: str
    age: int
    weight: float
    height: float
    familyHistory: str
    favc: str  # Frequent high-caloric food consumption
    fcvc: int  # Frequency of vegetable consumption
    ncp: int   # Number of main meals
    caec: str  # Consumption of food between meals
    ch2o: int  # Daily water intake
    calc: str  # Consumption of alcohol
    scc: str   # Calorie consumption monitoring
    faf: int   # Physical activity frequency
    tue: int   # Time using technology
    mtrans: str # Main transportation used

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

# Exercise library with YouTube links
exercise_library = {
    "Insufficient_Weight": [
        {"name": "Basic Push-ups for Beginners", "link": "https://www.youtube.com/watch?v=IODxDxX7oi4"},
        {"name": "Bodyweight Squats", "link": "https://www.youtube.com/watch?v=YaXPRqUwItQ"},
        {"name": "Wall Sit Exercise", "link": "https://www.youtube.com/watch?v=2-nVQXbI9zo"},
        {"name": "Glute Bridges", "link": "https://www.youtube.com/watch?v=OUgsJ8-Vi0E"},
        {"name": "Standing Calf Raises", "link": "https://www.youtube.com/watch?v=gwLzBJYoWlI"}
    ],
    "Normal_Weight": [
        {"name": "30 Minute Cardio Workout", "link": "https://www.youtube.com/watch?v=ml6cT4AZdqI"},
        {"name": "Full Body Strength Training", "link": "https://www.youtube.com/watch?v=KUMrV5bXl80"},
        {"name": "Yoga for Flexibility", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"},
        {"name": "Swimming Workout", "link": "https://www.youtube.com/watch?v=3H1yQhH1g5w"},
        {"name": "Walking Exercise", "link": "https://www.youtube.com/watch?v=a91Jv93o44Y"}
    ],
    "Overweight_Level_I": [
        {"name": "Low Impact Cardio", "link": "https://www.youtube.com/watch?v=1s1plPVs7r0"},
        {"name": "Beginner Bodyweight Workout", "link": "https://www.youtube.com/watch?v=TU8QYVW0Q-A"},
        {"name": "Seated Exercises", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"},
        {"name": "Water Aerobics", "link": "https://www.youtube.com/watch?v=3H1yQhH1g5w"},
        {"name": "Walking Workout", "link": "https://www.youtube.com/watch?v=a91Jv93o44Y"}
    ],
    "Overweight_Level_II": [
        {"name": "Fat Burning Cardio", "link": "https://www.youtube.com/watch?v=1s1plPVs7r0"},
        {"name": "Low Impact HIIT", "link": "https://www.youtube.com/watch?v=1s1plPVs7r0"},
        {"name": "Resistance Band Workout", "link": "https://www.youtube.com/watch?v=1s1plPVs7r0"},
        {"name": "Chair Exercises", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"},
        {"name": "Swimming for Weight Loss", "link": "https://www.youtube.com/watch?v=3H1yQhH1g5w"}
    ],
    "Obesity_Type_I": [
        {"name": "Beginner Walking Program", "link": "https://www.youtube.com/watch?v=a91Jv93o44Y"},
        {"name": "Seated Cardio Workout", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"},
        {"name": "Chair Yoga", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"},
        {"name": "Water Exercises", "link": "https://www.youtube.com/watch?v=3H1yQhH1g5w"},
        {"name": "Gentle Stretching", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"}
    ],
    "Obesity_Type_II": [
        {"name": "Physical Therapy Exercises", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"},
        {"name": "Aquatic Therapy", "link": "https://www.youtube.com/watch?v=3H1yQhH1g5w"},
        {"name": "Seated Workouts", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"},
        {"name": "Range of Motion Exercises", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"},
        {"name": "Breathing Exercises", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"}
    ],
    "Obesity_Type_III": [
        {"name": "Bedside Exercises", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"},
        {"name": "Breathing and Relaxation", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"},
        {"name": "Range of Motion", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"},
        {"name": "Gentle Stretching", "link": "https://www.youtube.com/watch?v=4CgFifVLFc0"},
        {"name": "Seated Mobility", "link": "https://www.youtube.com/watch?v=2M7r5LJ2k8Y"}
    ]
}

@app.get("/")
def read_root():
    return {"message": "Obesity Prediction API"}

@app.post("/predict")
def predict_obesity(data: ObesityPredictionRequest):
    # Note: No user input is written to any database, file, or log - predictions run in-memory per request only
    try:
        # Convert input data to DataFrame for model prediction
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
            'SMOKE': ['no'],  # Default value as not in form
            'CH2O': [data.ch2o],
            'SCC': [data.scc],
            'FAF': [data.faf],
            'TUE': [data.tue],
            'CALC': [data.calc],
            'MTRANS': [data.mtrans]
        }
        
        df = pd.DataFrame(input_data)
        
        # Preprocess the data (same as training)
        # Encode categorical variables to match training data
        df['Gender'] = df['Gender'].map({'Male': 0, 'Female': 1})
        df['family_history_with_overweight'] = df['family_history_with_overweight'].map({'no': 0, 'yes': 1})
        df['FAVC'] = df['FAVC'].map({'no': 0, 'yes': 1})
        df['CAEC'] = df['CAEC'].map({'no': 0, 'Sometimes': 1, 'Frequently': 2, 'Always': 3})
        df['SMOKE'] = df['SMOKE'].map({'no': 0, 'yes': 1})
        df['SCC'] = df['SCC'].map({'no': 0, 'yes': 1})
        df['CALC'] = df['CALC'].map({'no': 0, 'Sometimes': 1, 'Frequently': 2, 'Always': 3})
        df['MTRANS'] = df['MTRANS'].map({
            'Automobile': 0,
            'Motorbike': 1,
            'Bike': 2,
            'Public_Transportation': 3,
            'Walking': 4
        })
        
        # Make prediction using the model
        if model is not None:
            prediction = model.predict(df)[0]
        else:
            # Dummy prediction if model not available
            prediction = "Normal_Weight"
        
        # Get diet recommendation and exercises based on prediction
        diet_recommendation = diet_recommendations.get(prediction, "Maintain a balanced diet with proper portion control.")
        exercises = exercise_library.get(prediction, [])
        
        # Return structured response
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
