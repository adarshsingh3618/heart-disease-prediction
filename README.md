# ❤️ Heart Disease Prediction Using Machine Learning

A machine learning-based web API that predicts the likelihood of heart disease using patient health parameters. The project uses a trained classification model integrated with **FastAPI** to provide real-time predictions through a REST API.

## 📌 Project Overview

Heart disease is one of the major causes of mortality worldwide. Early identification of potential risk factors can help support timely medical evaluation.

This project applies machine learning techniques to build a binary classification model that predicts whether a patient is likely to have heart disease based on clinical attributes.

The trained model is deployed using FastAPI, allowing users and applications to submit patient data and receive predictions with probability scores.

## 🚀 Key Features

- Machine Learning-based heart disease prediction.
- Binary classification (Heart Disease / No Heart Disease).
- Data preprocessing and missing-value handling.
- Random Forest classification model.
- Model evaluation using multiple classification metrics.
- FastAPI-based REST API integration.
- Prediction probability using `predict_proba()`.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Processing | NumPy, Pandas |
| Machine Learning | Scikit-learn |
| Data Visualization | Matplotlib, Seaborn |
| API Development | FastAPI |
| API Server | Uvicorn |
| Model Persistence | Joblib / Pickle |

## 📊 Dataset

The project uses a heart disease dataset containing clinical and demographic attributes.

Important features include:

- Age
- Sex
- Chest Pain Type (`cp`)
- Resting Blood Pressure (`trestbps`)
- Cholesterol (`chol`)
- Fasting Blood Sugar (`fbs`)
- Resting ECG (`restecg`)
- Maximum Heart Rate (`thalach`)
- Exercise-Induced Angina (`exang`)
- ST Depression (`oldpeak`)
- Slope
- Number of Major Vessels (`ca`)
- Thalassemia (`thal`)

**Target:** Binary classification indicating the presence or absence of heart disease.

## 🧠 Machine Learning Workflow

1. Data loading and exploratory data analysis (EDA).
2. Data cleaning and preprocessing.
3. Handling missing values using SimpleImputer.
4. Feature preparation and model training.
5. Random Forest classification.
6. Model evaluation and performance analysis.
7. Saving the trained model.
8. Integrating the model with FastAPI.

## 📈 Model Performance

The final evaluated model achieved the following results:

| Evaluation Metric | Score |
|---|---:|
| Accuracy | 88.04% |
| Balanced Accuracy | 87.54% |
| Recall | 92.16% |
| Specificity | 82.93% |
| F1-Score | 89.52% |
| ROC-AUC | 92.41% |

These results are from the evaluated test set. Performance on other populations may differ.

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/adarshsingh3618/heart-disease-prediction.git
cd heart-disease-prediction
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

Activate it:

**macOS / Linux**
```bash
source venv/bin/activate
```

**Windows**
```bash
venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the FastAPI application

```bash
uvicorn main:app --reload
```

Replace `main` with the actual Python filename containing your FastAPI application if different.

### 5. Access the API documentation

Open your browser:

```text
http://127.0.0.1:8000/docs
```

FastAPI provides interactive Swagger documentation for testing the prediction endpoint.

## 🔌 API Usage

### Prediction Endpoint

```text
POST /predict
```

The API accepts patient health parameters and returns a binary prediction along with the predicted probability of heart disease.

Example response:

```json
{
  "prediction": 1,
  "probability": 0.87
}
```

*Example response format; actual values depend on the input.*

## 📁 Project Structure

```text
heart-disease-prediction/
│
├── main.py
├── heart_model.pkl
├── requirements.txt
├── README.md
└── ...
```

The structure above illustrates the main application and model files. Adjust filenames to match the actual repository.

## 🔮 Future Improvements

- Develop a user-friendly frontend interface.
- Explore additional classification algorithms.
- Improve model generalization through cross-validation.
- Add Docker-based deployment.
- Deploy the API to a cloud platform.
- Implement model monitoring and versioning.

## ⚠️ Disclaimer

This project is developed for educational and machine learning research purposes. Its predictions are not a substitute for professional medical diagnosis or clinical decision-making.

## 👨‍💻 Author

**Adarsh Singh**

- GitHub: [@adarshsingh3618](https://github.com/adarshsingh3618)
- Project: [Heart Disease Prediction](https://github.com/adarshsingh3618/heart-disease-prediction)

---

⭐ If you find this project interesting, consider giving it a star!
