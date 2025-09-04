FROM node:20.0.0 as build

WORKDIR .

COPY . .

RUN npm install && npm run build^prod

FROM nginx
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build ./dist /var/www