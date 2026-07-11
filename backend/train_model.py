import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import accuracy_score
from ucimlrepo import fetch_ucirepo
import xgboost as xgb
import numpy as np
from datetime import datetime
import joblib

def train_model():
    # Fetch data
    data = fetch_ucirepo(id=544)
    X = data.data.features
    y = data.data.targets
    
    # Handle categorical variables
    categorical_columns = ['Gender', 'family_history_with_overweight', 'FAVC', 'CAEC', 'SMOKE', 'SCC', 'CALC', 'MTRANS']
    
    # Encode categorical variables
    le_dict = {}
    for col in categorical_columns:
        if col in X.columns:
            le = LabelEncoder()
            X[col] = le.fit_transform(X[col].astype(str))
            le_dict[col] = le
    
    # Encode target variable
    y_le = LabelEncoder()
    y_encoded = y_le.fit_transform(y.values.ravel())
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)
    
    # Feature scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Try XGBoost with hyperparameter tuning
    xgb_model = xgb.XGBClassifier(
        n_estimators=200,
        max_depth=6,
        learning_rate=0.1,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42
    )
    
    # Train model
    xgb_model.fit(X_train_scaled, y_train)
    
    # Predict and calculate accuracy
    y_pred = xgb_model.predict(X_test_scaled)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"Model accuracy on test set: {accuracy:.4f}")
    
    # Log accuracy
    log_accuracy(accuracy, "XGBoost with hyperparameter tuning")
    
    # Save the trained model
    joblib.dump(xgb_model, 'backend/model.pkl')
    joblib.dump(scaler, 'backend/scaler.pkl')
    joblib.dump(le_dict, 'backend/le_dict.pkl')
    joblib.dump(y_le, 'backend/y_le.pkl')
    print("Model and preprocessing objects saved to backend/")
    
    return xgb_model, scaler, le_dict, y_le

def log_accuracy(accuracy, method_description):
    """Log model accuracy to MODEL_LOG.md"""
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_entry = f"| {timestamp} | {method_description} | {accuracy:.4f} |\n"
    
    try:
        with open("MODEL_LOG.md", "r") as f:
            content = f.read()
    except FileNotFoundError:
        content = """# Model Accuracy Log

| Date & Time | Method | Accuracy |
|-------------|--------|----------|
"""
    
    # Insert new entry before the last line
    lines = content.split("\n")
    if len(lines) > 2:
        lines.insert(-1, log_entry.strip())
        content = "\n".join(lines)
    else:
        content += log_entry
    
    with open("MODEL_LOG.md", "w") as f:
        f.write(content)
    
    print(f"Accuracy logged: {accuracy:.4f} using {method_description}")

if __name__ == "__main__":
    model, scaler, le_dict, y_le = train_model()
    print("Model training completed!")
