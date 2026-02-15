#!/bin/bash

echo "🚀 Oblivion Blocks - Instalación Rápida"
echo "======================================="
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor, instala Node.js primero."
    echo "   Visita: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js encontrado: $(node --version)"
echo ""

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado."
    exit 1
fi

echo "✓ npm encontrado: $(npm --version)"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencias instaladas correctamente"
    echo ""
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi

# Compilar para producción
echo "🔨 Compilando bloques..."
npm run build

if [ $? -eq 0 ]; then
    echo "✓ Bloques compilados correctamente"
    echo ""
else
    echo "❌ Error al compilar bloques"
    exit 1
fi

echo "✅ ¡Instalación completada!"
echo ""
echo "📝 Próximos pasos:"
echo "   1. Copia esta carpeta a wp-content/plugins/"
echo "   2. Activa el plugin desde el panel de WordPress"
echo "   3. Los bloques estarán disponibles en la categoría 'Oblivion Blocks'"
echo ""
echo "💻 Para desarrollo:"
echo "   Ejecuta 'npm start' para compilar con modo watch"
echo ""
