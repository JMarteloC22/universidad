# servicio-usuarios/Dockerfile

# 1. Usar una imagen base oficial de Node.js. 'alpine' es una versión ligera, ideal para producción.
FROM node:18-alpine

# 2. Establecer el directorio de trabajo dentro del contenedor.
WORKDIR /app

# 3. Copiar los archivos de definición de dependencias.
# Se copian primero para aprovechar el caché de Docker. Si estos archivos no cambian,
# Docker no reinstalará las dependencias en futuras construcciones, acelerando el proceso.
COPY package*.json ./

# 4. Instalar las dependencias del proyecto definidas en package.json.
RUN npm install

# 5. Copiar el resto de los archivos de la aplicación al directorio de trabajo del contenedor.
COPY . .

# 6. Exponer el puerto. Esto es documentación para indicar qué puerto usa la aplicación.
EXPOSE 3001

# 7. Comando para iniciar la aplicación cuando se ejecute el contenedor.
CMD ["node", "index.js"]
