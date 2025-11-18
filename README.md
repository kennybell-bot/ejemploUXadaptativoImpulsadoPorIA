# Tienda UX Adaptativa (Demo)

Pequeña demo de una tienda con una página de producto adaptativa según perfil de usuario.

Contenido
- `backend/`: Flask API que entrena/carga un clasificador (DecisionTree) y expone `/classify`.
- `frontend/`: Aplicación React (Vite) que consume la API y muestra vistas adaptadas.

Quick start (Windows PowerShell)

Backend
```powershell
cd backend
python -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Frontend
```powershell
cd frontend
npm install
npm run dev
# open the URL shown by Vite (e.g. http://127.0.0.1:5173)
```

Notas importantes
- No commit: `backend/model.joblib`, `.venv/`, `frontend/node_modules/` (ver `.gitignore`).
- El modelo se genera de forma sintética la primera vez en `backend/model.py` (ver `get_model()`).

Cómo subir a GitHub
1. Crea un repo en GitHub (web o `gh repo create`).
2. Desde la raíz del proyecto:
```powershell
git init
git add .
git commit -m "Initial commit: adaptative-ux-demo"
git remote add origin <URL-REPO>
git branch -M main
git push -u origin main
```

Si quieres que cree el repo en tu cuenta usando `gh` o te ayude a empujar el primer commit, dime y te doy los comandos exactos o lo hago si me autoriza tu token (no compartas credenciales aquí).
# Tienda con UX Adaptativo guiado por IA (Demo)

Este repositorio contiene un ejemplo mínimo de tienda virtual que adapta su interfaz según el perfil del usuario usando un modelo de scikit-learn.

Estructura principal:

- `backend/` - Flask API y modelo scikit-learn que clasifica perfiles.
- `frontend/` - React app que carga archivos JSON de usuario y solicita la clasificación al backend, mostrando la interfaz adaptada.

Perfiles (JSON):
- `frontend/public/users/user_frequent.json` - Comprador frecuente y rápido
- `frontend/public/users/user_new.json` - Comprador nuevo y cauteloso
- `frontend/public/users/user_visual.json` - Navegador visual

Cómo ejecutar (PowerShell en Windows):

1) Instalar dependencias del backend

```powershell
cd "./backend"
python -m pip install -r requirements.txt
```

2) Ejecutar el backend (puerto 5000)

```powershell
cd "../"
python -m backend.app
# o: python backend/app.py
```

3) Instalar dependencias del frontend y arrancar (puerto 3000)

```powershell
cd "./frontend"
npm install
npm start
```

4) Abrir en el navegador: http://localhost:3000

Flujo:
- Selecciona uno de los perfiles en la izquierda; la app cargará el JSON y llamará a `http://localhost:5000/classify`.
- El backend responde con la categoría y el frontend muestra la versión adaptada de la página del producto.

Notas / mejoras posibles:
- Persistir y serializar el modelo (joblib) para evitar reentrenar en cada inicio.
- Añadir validación y manejo de errores más robusto.
- Integrar pruebas unitarias para el endpoint y el componente React.
