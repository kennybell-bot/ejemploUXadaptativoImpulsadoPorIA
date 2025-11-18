from flask import Flask, request, jsonify
from flask_cors import CORS
from model import get_model, predict_category

app = Flask(__name__)
CORS(app)

# Train model at startup
model, encoder = get_model()

LABELS = {
    0: "Comprador Frecuente y Rápido",
    1: "Comprador Nuevo y Cauteloso",
    2: "Navegador Visual"
}


@app.route('/classify', methods=['POST'])
def classify():
    payload = request.get_json()
    if not payload:
        return jsonify({'error': 'empty payload'}), 400

    try:
        avg_time = float(payload['avg_time'])
        purchases = int(payload['purchases_last_3_months'])
        device = str(payload['device_type'])
    except Exception as e:
        return jsonify({'error': 'invalid input', 'detail': str(e)}), 400

    X = [[avg_time, purchases, device]]
    try:
        pred = predict_category(model, encoder, X)
    except Exception as e:
        return jsonify({'error': 'prediction error', 'detail': str(e)}), 500

    code = int(pred[0])
    return jsonify({'category': LABELS.get(code, 'Desconocido'), 'code': code})


if __name__ == '__main__':
    # Run development server
    app.run(host='0.0.0.0', port=5000, debug=True)
