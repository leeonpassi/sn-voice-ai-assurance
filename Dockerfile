FROM node:24-bookworm-slim
WORKDIR /app
RUN mkdir /data && chown node:node /data
COPY *.mjs ./
USER node
EXPOSE 8080
CMD ["node","service.mjs"]
