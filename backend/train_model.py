import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import accuracy_score
from ucimlrepo import fetch_ucirepo
import xgboost as xgb
import numpy as np
from datetime import datetime
import joblib
from sklearn.model_selection import GridSearchCV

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
    xgb_model = xgb.XGBClassifier(random_state=42)
    
    # Define parameter grid for tuning
    param_grid = {
        'n_estimators': [100, 200],
        'max_depth': [6, 9],
        'learning_rate': [0.1, 0.2],
        'subsample': [0.8, 1.0]
    }
    
    # Perform grid search with cross-validation
    grid_search = GridSearchCV(
        estimator=xgb_model,
        param_grid=param_grid,
        cv=3,
        scoring='accuracy',
        n_jobs=-1,
        verbose=0
    )
    
    grid_search.fit(X_train_scaled, y_train)
    
    # Get best model
    best_model = grid_search.best_estimator_
    
    # Predict and calculate accuracy
    y_pred = best_model.predict(X_test_scaled)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"Model accuracy on test set: {accuracy:.4f}")
    print(f"Best parameters: {grid_search.best_params_}")
    
    # Log accuracy
    log_accuracy(accuracy, f"XGBoost with hyperparameter tuning. Best params: {grid_search.best_params_}")
    
    # Save the trained model
    joblib.dump(best_model, 'backend/model.pkl')
    joblib.dump(scaler, 'backend/scaler.pkl')
    joblib.dump(le_dict, 'backend/le_dict.pkl')
    joblib.dump(y_le, 'backend/y_le.pkl')
    print("Model and preprocessing objects saved to backend/")
    
    return best_model, scaler, le_dict, y_le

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
