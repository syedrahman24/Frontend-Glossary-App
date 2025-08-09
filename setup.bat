@echo off
echo Installing Frontend Glossary App dependencies...
echo.

npm install

if %errorlevel% neq 0 (
    echo.
    echo Error installing dependencies. Please make sure Node.js and npm are installed.
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.
echo Starting the development server...
echo.

npm start
