import os
import numpy as np
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

def get_model():
    """Train a small DecisionTreeClassifier on synthetic data and return (model, encoder).
    If a serialized model exists (model.joblib) it will be loaded instead of retraining.
    Features: [avg_time_seconds (float), purchases_last_3_months (int), device_type (str)]
    Labels: 0=FrequentFast, 1=NewCautious, 2=VisualBrowser
    """

    model_path = os.path.join(os.path.dirname(__file__), 'model.joblib')
    if os.path.exists(model_path):
        data = joblib.load(model_path)
        return data['model'], data['encoder']

    devices = ['Móvil', 'Escritorio', 'Tablet']
    X = []
    y = []

    # Frequent & Fast (label 0)
    for _ in range(50):
        avg = np.random.normal(8, 5)
        avg = float(max(1.0, avg))
        purchases = int(np.random.randint(10, 50))
        dev = np.random.choice(devices)
        X.append([avg, purchases, dev])
        y.append(0)

    # New & Cautious (label 1)
    for _ in range(50):
        avg = np.random.normal(120, 30)
        avg = float(max(5.0, avg))
        purchases = int(np.random.randint(0, 2))
        dev = np.random.choice(devices)
        X.append([avg, purchases, dev])
        y.append(1)

    # Visual Browser (label 2)
    for _ in range(50):
        avg = np.random.normal(60, 20)
        avg = float(max(3.0, avg))
        purchases = int(np.random.randint(0, 5))
        dev = np.random.choice(devices)
        X.append([avg, purchases, dev])
        y.append(2)

    # Label-encode device types
    enc = LabelEncoder()
    enc.fit(devices)
    devs = [row[2] for row in X]
    dev_encoded = enc.transform(devs)

    X_num = np.array([[row[0], row[1], dev_encoded[i]] for i, row in enumerate(X)])

    clf = DecisionTreeClassifier(random_state=42)
    clf.fit(X_num, y)

    # Persist model + encoder to avoid retraining on every start
    try:
        joblib.dump({'model': clf, 'encoder': enc}, model_path)
    except Exception:
        # If saving fails, continue without blocking the app
        pass

    return clf, enc


def predict_category(model, encoder, X):
    """X: list of rows [avg_time, purchases, device]
    returns: array of predicted labels
    """
    devs = [row[2] for row in X]
    dev_encoded = encoder.transform(devs)
    arr = np.array([[row[0], row[1], dev_encoded[i]] for i, row in enumerate(X)])
    return model.predict(arr)
