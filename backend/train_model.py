import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
from ucimlrepo import fetch_ucirepo

def train_model():
    # Fetch the UCI Obesity dataset
    data = fetch_ucirepo(id=544)
    X = data.data.features
    y = data.data.targets
    
    # Handle categorical variables by one-hot encoding
    X = pd.get_dummies(X, drop_first=True)
    
    # Split the data into train and test sets
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Train a RandomForest classifier
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # Make predictions on test set
    y_pred = model.predict(X_test)
    
    # Calculate accuracy
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model accuracy on test set: {accuracy:.4f}")
    
    # Save the trained model
    joblib.dump(model, 'backend/model.pkl')
    print("Model saved to backend/model.pkl")

if __name__ == "__main__":
    train_model()
