from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import pandas as pd
import joblib


# Load trained model
model = joblib.load("heart_model.pkl")


# Create FastAPI application
app = FastAPI(
    title="Heart Disease Prediction API",
    description="Heart Disease Prediction using Machine Learning",
    version="1.0"
)


# Input data structure
class HeartData(BaseModel):
    age: float
    sex: float
    cp: float
    trestbps: float
    chol: float
    fbs: float
    restecg: float
    thalach: float
    exang: float
    oldpeak: float
    slope: float
    ca: float
    thal: float


# Home page
@app.get("/")
def home():
    return FileResponse("static/index.html")


# Prediction endpoint
@app.post("/predict")
def predict(data: HeartData):

    input_data = pd.DataFrame([data.model_dump()])

    prediction = model.predict(input_data)[0]

    probability = model.predict_proba(input_data)[0][1]

    if prediction == 1:
        result = "Heart disease detected"
    else:
        result = "No heart disease detected"

    return {
        "prediction": int(prediction),
        "result": result,
        "probability": round(float(probability), 4)
    }


# Serve frontend files
app.mount(
    "/static",
    StaticFiles(directory="static"),
    name="static"
)