FROM node:20

WORKDIR /backendapp

COPY package*.json ./

RUN npm install

RUN npm install express

RUN npm install mysql2

RUN npm install cors

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]