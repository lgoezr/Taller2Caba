# Imagen base: Node.js versión 18, ligera (Alpine)
FROM node:18-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copia los archivos de dependencias
COPY package*.json ./

# Instala solo dependencias necesarias para producción
RUN npm ci --only=production

# Copia todo el resto del código fuente
COPY . .

# Usa un usuario sin privilegios
USER node

# Expone el puerto 3000 (donde corre tu app)
EXPOSE 3000

# Define el entorno como producción
ENV NODE_ENV=production

# Comando para iniciar tu aplicación
CMD ["node", "src/server.js"]
